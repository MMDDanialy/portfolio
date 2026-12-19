#!/usr/bin/env python3
"""Build a public A4 resume PDF from a resume image.

Usage:
  uv run --with pillow --with numpy --with img2pdf python scripts/make-resume-pdf.py \
      --input uploads/photo_....jpg --output public/resume.pdf \
      --redact 330,812,525,884 --redact 304,888,550,978

Each --redact rect (x0,y0,x1,y1 in source pixels) is covered with a smooth
fill interpolated from the rows just above and below it, so private fields
disappear without ugly black boxes.

The page is A4 at 150 DPI: the image is centred on a dark canvas sampled from
the resume's own corner colour, leaving slim side margins.
"""

from __future__ import annotations

import argparse
import io
import tempfile
from pathlib import Path

import img2pdf
import numpy as np
from PIL import Image, ImageFilter


def parse_rect(value: str) -> tuple[int, int, int, int]:
    parts = [int(p) for p in value.split(",")]
    if len(parts) != 4:
        raise argparse.ArgumentTypeError("rect must be x0,y0,x1,y1")
    return parts[0], parts[1], parts[2], parts[3]


def redact(arr: np.ndarray, rects: list[tuple[int, int, int, int]]) -> np.ndarray:
    h, w, _ = arr.shape
    out = arr.astype(np.float32) / 255.0

    for x0, y0, x1, y1 in rects:
        x0, y0 = max(0, x0), max(0, y0)
        x1, y1 = min(w, x1), min(h, y1)

        # Background gradient sampled from rows directly above / below the block.
        top = np.median(out[max(0, y0 - 5):y0, x0:x1], axis=(0, 1))
        bottom = np.median(out[y1:min(h, y1 + 5), x0:x1], axis=(0, 1))
        t = np.linspace(0.0, 1.0, y1 - y0, dtype=np.float32)[:, None, None]
        fill = top[None, None, :] * (1 - t) + bottom[None, None, :] * t

        # Feathered alpha: interior fully opaque, outer ~6px melts into the texture.
        feather = 6
        ramp = np.ones((y1 - y0, x1 - x0), dtype=np.float32)
        for i in range(feather):
            v = (i + 1) / (feather + 1)
            ramp[i, :] = np.minimum(ramp[i, :], v)
            ramp[-1 - i, :] = np.minimum(ramp[-1 - i, :], v)
            ramp[:, i] = np.minimum(ramp[:, i], v)
            ramp[:, -1 - i] = np.minimum(ramp[:, -1 - i], v)
        alpha = ramp[:, :, None]

        region = out[y0:y1, x0:x1]
        out[y0:y1, x0:x1] = region * (1 - alpha) + fill * alpha

    return np.clip(out * 255.0, 0, 255).astype(np.uint8)


def build_a4(arr: np.ndarray, dpi: int = 150) -> Image.Image:
    src = Image.fromarray(arr)
    page_w, page_h = round(210 / 25.4 * dpi), round(297 / 25.4 * dpi)  # 1240 x 1754

    corner = arr[4:24, 4:24].reshape(-1, 3)
    bg = tuple(int(v) for v in np.median(corner, axis=0))

    margin = round(7 / 25.4 * dpi)  # 7 mm top/bottom
    target_h = page_h - 2 * margin
    target_w = round(src.width * target_h / src.height)
    if target_w > page_w - 2 * round(6 / 25.4 * dpi):
        target_w = page_w - 2 * round(6 / 25.4 * dpi)
        target_h = round(src.height * target_w / src.width)

    scaled = src.resize((target_w, target_h), Image.Resampling.LANCZOS)
    scaled = scaled.filter(ImageFilter.UnsharpMask(radius=1.4, percent=55, threshold=2))

    page = Image.new("RGB", (page_w, page_h), bg)
    page.paste(scaled, ((page_w - target_w) // 2, (page_h - target_h) // 2))
    return page


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--redact", action="append", type=parse_rect, default=[])
    parser.add_argument("--title", default="Mohammad Daniali — Resume")
    parser.add_argument("--author", default="Mohammad Daniali")
    parser.add_argument(
        "--subject", default="Resume — AI & Software Developer / ML Researcher"
    )
    args = parser.parse_args()

    src = Image.open(args.input).convert("RGB")
    arr = np.asarray(src)
    if args.redact:
        arr = redact(arr, args.redact)

    # Verification: covered blocks must contain no bright (text) pixels left.
    for x0, y0, x1, y1 in args.redact:
        block = arr[y0:y1, x0:x1].astype(np.float32).mean(axis=2)
        print(f"redact {x0},{y0},{x1},{y1}: max luminance {block.max():.0f}")

    page = build_a4(arr)
    buf = io.BytesIO()
    page.save(buf, format="JPEG", quality=92, subsampling=0, optimize=True, dpi=(150, 150))

    out = Path(args.output)
    out.parent.mkdir(parents=True, exist_ok=True)
    pdf_bytes = img2pdf.convert(
        buf.getvalue(),
        title=args.title,
        author=args.author,
        subject=args.subject,
        layout_fun=img2pdf.get_layout_fun(pagesize=(img2pdf.mm_to_pt(210), img2pdf.mm_to_pt(297))),
    )
    out.write_bytes(pdf_bytes)
    print(f"wrote {out} ({len(pdf_bytes) / 1024:.1f} KB, page {page.size[0]}x{page.size[1]} @ 150 dpi)")


if __name__ == "__main__":
    main()
