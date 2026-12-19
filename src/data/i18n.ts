import type { ProjectCategory } from "./projects";
import type { RecordKind } from "./record";

export type Lang = "en" | "fa";

export interface ProjectTranslation {
  title: string;
  kicker: string;
  summary: string;
  description: string;
  highlights: string[];
  badges: string[];
  accessNote?: string;
  plateCaption: string;
}

export interface RecordTranslation {
  title: string;
  meta: string[];
  detail?: string;
  date: string;
}

export const UI_COPY = {
  en: {
    pageTitle: "Mohammad Daniali — AI & Software Developer, ML Researcher",
    skipToContent: "Skip to content",
    brandName: "Mohammad Daniali",
    brandRole: "AI & ML Systems",
    nav: {
      hero: "Index",
      about: "About",
      work: "Work",
      workFull: "Selected Work",
      capabilities: "Capabilities",
      record: "Record",
      contact: "Contact",
      exploreWork: "Explore Work",
      index: "Index",
      navigation: "Navigation",
      closeNav: "Close navigation menu",
      resume: "Resume (EN)",
      resumeAria: "Download English resume (PDF)",
    },
    theme: {
      groupLabel: "Theme switcher",
      light: "Day",
      dark: "Night",
    },
    hero: {
      chip: "AI & Software Developer · ML Researcher",
      location: "Tehran, Iran · B.Sc. Computer Engineering",
      titleStart: "Building grounded ",
      titleAccent: "AI systems",
      titleEnd: " from research to software.",
      lead: "I engineer edge computer vision research, retrieval-verified RAG assistants, local LLM tooling, FastAPI backends, and embedded automation — documented honestly from working architecture to current status.",
      ctaPrimary: "Explore Selected Work",
      copied: "Copied email",
      copiedLive: "Email address copied to clipboard.",
      schematicLabel: "Flagship Architecture · Fig. 01",
      factSystems: "Documented systems",
      factSkills: "Confirmed skills",
      factDomains: "Core domains",
      spotlightKicker: "Flagship Research Spotlight",
    },
    about: {
      kicker: "Profile",
      title: "Research depth paired with practical software delivery.",
      lead: "I'm a Computer Engineering student and independent ML researcher focused on turning model ideas into inspectable, reliable tools.",
      p1: "My work spans the full stack around machine learning: knowledge distillation for edge vision hardware, retrieval-augmented legal assistants grounded in primary sources, local voice-and-LLM orchestration, and structured Python backends.",
      p2: "Every project in this portfolio is documented with its real architecture, stack, and current verification state — keeping research-in-progress clearly separated from live products.",
      pillarsTitle: "Primary Engineering Pillars",
      pillars: [
        {
          name: "Edge Computer Vision & Distillation",
          desc: "Teacher–student training pipelines, confidence-gated self-repair loops, and hardware-aware vision models.",
        },
        {
          name: "Grounded RAG & LLM Tooling",
          desc: "Source-verified legal retrieval, local Ollama & Gemini assistants, and practical MCP agent workflows.",
        },
        {
          name: "APIs, Automation & Embedded",
          desc: "FastAPI + SQLite/Firestore backends, CAD scripting in 3ds Max, and ESP32/Arduino sensor control systems.",
        },
      ],
    },
    work: {
      kicker: "Selected Work",
      title: "Eight documented systems.",
      lead: "From adaptive knowledge distillation and legal RAG to backend APIs, CAD automation, and embedded hardware. Inspect any card to view its full architecture schematic.",
      filterAria: "Filter projects by category",
      flagshipTag: "Flagship",
      schematicTag: "Architecture schematic",
      inspect: "Inspect architecture",
      modalOverview: "System Overview",
      modalHighlights: "Verified Highlights",
      modalStack: "Stack & Access",
      modalClose: "Close",
      modalCloseAria: "Close architecture inspector",
    },
    capabilities: {
      kicker: "Capabilities",
      skillsCount: "confirmed skills",
      title: "Skills backed by project evidence.",
      lead: "No rating bars or logo walls — each confirmed skill links directly to the documented systems where it is applied.",
      skillsUnit: "skills",
      noLinkedProject: "No linked project yet",
    },
    record: {
      kicker: "Record",
      title: "Education, research & training.",
      lead: "Listed newest first with status-accurate markers — ongoing studies and research are highlighted in copper.",
    },
    contact: {
      kicker: "05 · Direct Contact",
      title: "Let's talk about ML research, AI systems, or engineering roles.",
      lead: "No contact form — email is the fastest way to reach me directly for research collaborations, software engineering projects, or technical questions about any system documented above.",
      emailLabel: "Direct Email",
      emailMe: "Email me",
      copyEmail: "Copy email",
      copied: "Copied",
      copiedLive: "Email copied to clipboard.",
      phoneLabel: "Direct Phone",
      callMe: "Call",
      copyPhone: "Copy phone",
      phoneCopied: "Copied",
      phoneCopiedLive: "Phone number copied to clipboard.",
      resumeEn: "Resume · EN",
      resumeFa: "Resume · FA",
      resumeEnAria: "Download English resume (PDF)",
      resumeFaAria: "Download Persian resume (PDF)",
      elsewhere: "Elsewhere",
    },
    footer: {
      sub: "AI & Software Developer / ML Researcher · Tehran, Iran. Documented work across machine learning, applied AI, backend systems, and embedded hardware.",
      email: "Email",
      copyright: "Built with verified project records.",
      backToTop: "Back to top",
    },
  },
  fa: {
    pageTitle: "محمد دانیالی — توسعه‌دهنده هوش مصنوعی و نرم‌افزار، پژوهشگر ML",
    skipToContent: "رفتن به محتوای اصلی",
    brandName: "محمد دانیالی",
    brandRole: "سیستم‌های هوش مصنوعی و ML",
    nav: {
      hero: "شروع",
      about: "درباره من",
      work: "پروژه‌ها",
      workFull: "پروژه‌های منتخب",
      capabilities: "توانمندی‌ها",
      record: "سوابق",
      contact: "تماس",
      exploreWork: "مشاهده پروژه‌ها",
      index: "فهرست",
      navigation: "ناوبری صفحه",
      closeNav: "بستن منوی ناوبری",
      resume: "رزومه (FA)",
      resumeAria: "دانلود رزومه فارسی (PDF)",
    },
    theme: {
      groupLabel: "تغییر تم روز و شب",
      light: "روز",
      dark: "شب",
    },
    hero: {
      chip: "توسعه‌دهنده هوش مصنوعی و نرم‌افزار · پژوهشگر ML",
      location: "تهران، ایران · کارشناسی مهندسی کامپیوتر",
      titleStart: "ساخت ",
      titleAccent: "سیستم‌های هوش مصنوعی",
      titleEnd: " مستند؛ از پژوهش تا نرم‌افزار واقعی.",
      lead: "در حوزهٔ بینایی ماشین روی سخت‌افزار لبه (Edge)، دستیارهای RAG با راستی‌آزمایی منابع، ابزارهای محلی LLM، بک‌اندهای FastAPI و اتوماسیون سخت‌افزاری کار می‌کنم — با مستندسازی صادقانه از معماری و وضعیت فعلی هر پروژه.",
      ctaPrimary: "مشاهده پروژه‌های منتخب",
      copied: "ایمیل کپی شد",
      copiedLive: "نشانی ایمیل در حافظه کپی شد.",
      schematicLabel: "معماری پروژه شاخص · Fig. 01",
      factSystems: "سیستم مستندشده",
      factSkills: "مهارت تأییدشده",
      factDomains: "حوزه تخصصی",
      spotlightKicker: "پروژه پژوهشی شاخص",
    },
    about: {
      kicker: "معرفی",
      title: "عمق پژوهشی در کنار مهندسی نرم‌افزار عملیاتی.",
      lead: "دانشجوی مهندسی کامپیوتر و پژوهشگر مستقل یادگیری ماشین هستم؛ تمرکزم تبدیل ایده‌های مدلی به ابزارهای قابل بررسی و قابل اتکاست.",
      p1: "کار من کل چرخهٔ اطراف یادگیری ماشین را پوشش می‌دهد: تقطیر دانش (Knowledge Distillation) برای سخت‌افزارهای لبه، دستیارهای حقوقی RAG متکی بر استنادهای معتبر، عامل‌های هوشمند محلی و بک‌اندهای ساختاریافتهٔ پایتون.",
      p2: "هر پروژه در این پرتفولیو با معماری واقعی، استک فنی و وضعیت دقیق آزمون‌ها مستند شده تا پژوهش‌های در حال انجام به روشنی از محصولات آماده تفکیک شوند.",
      pillarsTitle: "ستون‌های اصلی مهندسی",
      pillars: [
        {
          name: "بینایی ماشین لبه و تقطیر دانش",
          desc: "پایپ‌لاین‌های آموزش معلم–شاگرد، حلقه‌های خودترمیمی مبتنی بر اطمینان مدل و مدل‌های بهینه برای سخت‌افزار لبه.",
        },
        {
          name: "سیستم‌های RAG مستند و ابزارهای LLM",
          desc: "بازیابی حقوقی با راستی‌آزمایی استناد، دستیارهای محلی Ollama و Gemini و جریان‌های کاری عامل‌محور MCP.",
        },
        {
          name: "APIها، اتوماسیون و سیستم‌های نهفته",
          desc: "بک‌اندهای FastAPI + SQLite/Firestore، اسکریپت‌نویسی CAD در 3ds Max و کنترلرهای سنسوری آردوینو/ESP.",
        },
      ],
    },
    work: {
      kicker: "پروژه‌های منتخب",
      title: "هشت سیستم مستندشده.",
      lead: "از تقطیر دانش تطبیقی و RAG حقوقی تا APIهای بک‌اند، اتوماسیون CAD و سخت‌افزار نهفته. برای مشاهدهٔ دیاگرام کامل معماری روی هر کارت کلیک کنید.",
      filterAria: "فیلتر پروژه‌ها بر اساس دسته‌بندی",
      flagshipTag: "شاخص",
      schematicTag: "شماتیک معماری",
      inspect: "بررسی معماری",
      modalOverview: "نمای کلی سیستم",
      modalHighlights: "ویژگی‌های تأییدشده",
      modalStack: "استک فنی و دسترسی",
      modalClose: "بستن",
      modalCloseAria: "بستن پنجره بررسی معماری",
    },
    capabilities: {
      kicker: "توانمندی‌ها",
      skillsCount: "مهارت تأییدشده",
      title: "مهارت‌هایی با پشتوانهٔ پروژه واقعی.",
      lead: "بدون نمودارهای امتیازی ساختگی — هر مهارت مستقیماً به پروژه‌های مستندی ارجاع می‌دهد که در آن‌ها به کار رفته است.",
      skillsUnit: "مهارت",
      noLinkedProject: "فعلاً پروژه متصلی ثبت نشده",
    },
    record: {
      kicker: "سوابق",
      title: "تحصیلات، پژوهش و دوره‌های تخصصی.",
      lead: "مرتب‌شده از جدید به قدیم با وضعیت دقیق — تحصیل و پژوهش‌های در جریان با نشانگر مسی مشخص شده‌اند.",
    },
    contact: {
      kicker: "05 · ارتباط مستقیم",
      title: "برای همکاری پژوهشی، پروژه‌های هوش مصنوعی یا فرصت‌های مهندسی در ارتباط باشیم.",
      lead: "بدون فرم تماس — ایمیل سریع‌ترین راه ارتباط مستقیم برای همکاری‌های پژوهشی، توسعه نرم‌افزار یا پرسش فنی درباره هر یک از سیستم‌های بالا است.",
      emailLabel: "ایمیل مستقیم",
      emailMe: "ارسال ایمیل",
      copyEmail: "کپی ایمیل",
      copied: "کپی شد",
      copiedLive: "ایمیل در حافظه کپی شد.",
      phoneLabel: "شماره تماس مستقیم",
      callMe: "تماس",
      copyPhone: "کپی شماره",
      phoneCopied: "کپی شد",
      phoneCopiedLive: "شماره تماس در حافظه کپی شد.",
      resumeEn: "رزومه · EN",
      resumeFa: "رزومه · FA",
      resumeEnAria: "دانلود رزومه انگلیسی (PDF)",
      resumeFaAria: "دانلود رزومه فارسی (PDF)",
      elsewhere: "شبکه‌ها",
    },
    footer: {
      sub: "توسعه‌دهنده هوش مصنوعی و نرم‌افزار / پژوهشگر یادگیری ماشین · تهران، ایران. مجموعه‌ای از پروژه‌های مستند در یادگیری ماشین، هوش مصنوعی کاربردی، بک‌اند و سخت‌افزار.",
      email: "ایمیل",
      copyright: "ساخته‌شده بر پایه سوابق واقعی و مستند پروژه‌ها.",
      backToTop: "بازگشت به بالا",
    },
  },
} as const;

export const CATEGORY_LABELS_FA: Record<ProjectCategory | "all", string> = {
  all: "همه پروژه‌ها",
  ml: "هوش مصنوعی و ML",
  llm: "هوش مصنوعی کاربردی",
  software: "مهندسی نرم‌افزار",
  embedded: "سخت‌افزار و نهفته",
};

export const CAPABILITY_DOMAINS_FA: Record<string, string> = {
  A: "یادگیری ماشین و بینایی ماشین",
  B: "مدل‌های زبانی، RAG و عامل‌های هوشمند",
  C: "توسعه نرم‌افزار و سیستم‌های داده",
  D: "مهندسی لبه، CAD و سیستم‌های نهفته",
};

export const RECORD_KIND_LABELS_FA: Record<RecordKind, string> = {
  education: "تحصیلات",
  research: "پژوهش",
  practice: "تجربه عملی",
  training: "دوره تخصصی",
  award: "افتخار",
};

export const RECORD_FA: Record<string, RecordTranslation> = {
  "B.Sc. in Computer Engineering": {
    title: "کارشناسی مهندسی کامپیوتر",
    meta: ["دانشگاه آزاد اسلامی، واحد تهران مرکزی"],
    detail: "دانشجوی فعلی.",
    date: "در حال تحصیل",
  },
  "Self-Repairing Learning System": {
    title: "سیستم یادگیری خودترمیم (Self-Repairing Learning System)",
    meta: ["پژوهش مستقل · تقطیر دانش برای بینایی ماشین روی سخت‌افزار لبه"],
    detail: "تست‌های پایپ‌لاین آموزش پاس شده‌اند؛ آموزش کامل GPU و حلقه خودترمیمی در حال توسعه است.",
    date: "در حال انجام",
  },
  "Practical MCP Training": {
    title: "دوره عملی ساخت سرورهای MCP",
    meta: ["آکادمی همراه اول"],
    date: "تکمیل‌شده",
  },
  "Claude Code in Action": {
    title: "دوره Claude Code in Action",
    meta: ["آکادمی Anthropic"],
    date: "تکمیل‌شده",
  },
  RAG: {
    title: "دوره تخصصی RAG",
    meta: ["آکادمی همراه اول"],
    date: "تکمیل‌شده",
  },
  "Google Cybersecurity Certificate": {
    title: "گواهی‌نامه امنیت سایبری گوگل (Google Cybersecurity)",
    meta: ["Google"],
    date: "تکمیل‌شده",
  },
};

export const PROJECTS_FA: Record<string, ProjectTranslation> = {
  "self-repairing-learning-system": {
    title: "سیستم یادگیری خودترمیم (Self-Repairing Learning System)",
    kicker: "تقطیر دانش تطبیقی · بینایی ماشین روی سخت‌افزار لبه",
    summary:
      "پایپ‌لاین پژوهشی که یک آشکارساز سنگین را به مدل شاگرد سبک برای لبه فشرده می‌کند و برای تشخیص افت دقت پیش‌بینی‌های خود طراحی شده است.",
    description:
      "این پژوهش روی تقطیر دانش تطبیقی (Adaptive Knowledge Distillation) از مدل معلم YOLO11x به مدل شاگرد YOLO11n برای تشخیص تک‌کلاسهٔ فرد (P-DESTRE) با هدف استقرار روی Raspberry Pi 5 تمرکز دارد. پایپ‌لاین آموزش با تلفات DFL و Feature-level پیاده‌سازی و تست شده و آموزش کامل GPU به همراه حلقهٔ خودترمیمی در دست انجام است.",
    highlights: [
      "انتقال دانش از معلم YOLO11x به شاگرد سبک YOLO11n روی مجموعه داده P-DESTRE.",
      "ترکیب تلفات DFL و تقطیر ویژگی‌ها (Feature Distillation) با هدف اجرا روی Raspberry Pi 5.",
      "تست‌های پایپ‌لاین آموزش با موفقیت پاس شده‌اند؛ آموزش کامل GPU T4 و حلقه خودترمیمی در حال اجراست.",
    ],
    badges: ["پژوهش در جریان", "تست پایپ‌لاین موفق"],
    plateCaption: "جریان تقطیر دانش تطبیقی از معلم YOLO11x به شاگرد YOLO11n و حلقه خودترمیمی.",
  },
  dadban: {
    title: "دادبان (DADBĀN)",
    kicker: "فناوری حقوقی ایران · معماری ماژولار فارسی و راست‌به‌چپ",
    summary:
      "دستیار حقوقی فارسی‌محور که بر اساس اسناد حقوقی کاربر پاسخ می‌دهد و استناد دقیق هر پاسخ را نمایش می‌دهد.",
    description:
      "یک محصول LegalTech فارسی با تحلیل چهارلایه قراردادهای PDF، بازیابی حقوقی RAG، راستی‌آزمایی استناد در ۶ بُعد، موتور ارزیابی ۷بُعدی و کنترل دسترسی مبتنی بر نقش (RBAC) روی Firestore و معماری تماماً RTL.",
    highlights: [
      "تحلیل چهارلایه قراردادهای PDF و بازیابی مستند بر پایه معماری Legal RAG.",
      "موتور راستی‌آزمایی استناد ۶بُعدی و ارزیابی کیفی ۷بُعدی برای کاهش خطای حقوقی.",
      "پشتیبانی بومی فارسی/راست‌به‌چپ، کنترل دسترسی RBAC و ذخیره‌سازی با Firestore.",
    ],
    badges: ["محصول فعال", "LegalTech"],
    plateCaption: "معماری تحلیل قرارداد، بازیابی حقوقی RAG و راستی‌آزمایی استناد در ۶ بُعد.",
  },
  "virtual-perfume-lab": {
    title: "آزمایشگاه مجازی عطر (Virtual Perfume Lab)",
    kicker: "هوش مصنوعی کاربردی · فرمولاسیون عطر",
    summary:
      "عطرسازی مجازی که در آن موتورهای قطعی محاسبات شیمی را انجام می‌دهند و Gemini نقد مستند به داده‌ها اضافه می‌کند.",
    description:
      "سیستمی دوزبانه (فارسی و انگلیسی) با ۸ موتور محاسباتی قطعی و کتابخانه مرجع ۱٬۴۷۹ ترکیب Scento که شباهت و اطمینان فرمول را در نسخه Similarity v2.2 می‌سنجد و خروجی گذرنامه تصویری PNG و نقد مستند Gemini ارائه می‌دهد.",
    highlights: [
      "۸ موتور محاسباتی قطعی متصل به کتابخانه مرجع ۱٬۴۷۹ فرمول Scento.",
      "موتور Similarity v2.2 برای سنجش دقیق شباهت و ضریب اطمینان فرمولاسیون.",
      "تولید نقد مستند با Gemini، خروجی کارت PNG و رابط دوزبانه EN / FA.",
    ],
    badges: ["نسخه آماده", "دوزبانه"],
    plateCaption: "هشت موتور قطعی، کتابخانه ۱٬۴۷۹ مرجع Scento و لایه نقد مستند Gemini.",
  },
  jarvis: {
    title: "جارویس (Jarvis)",
    kicker: "عامل هوشمند شخصی · اپلیکیشن دسکتاپ محلی",
    summary:
      "عامل هوش مصنوعی دسکتاپ که پیش از اجرا مجوز می‌گیرد، ابزارها را اجرا می‌کند و تغییر نهایی را دوباره راستی‌آزمایی می‌کند.",
    description:
      "یک عامل دسکتاپ دوزبانه (فارسی/انگلیسی) با طبقه‌بندی نیت کاربر، مسیریاب ۲۱ ابزار، دروازه مجوز سه‌سطحی (A/B/C با امضای HMAC-SHA256)، راستی‌آزمایی بازخوانی وضعیت، حافظه SQLite WAL/FTS5 و ۳۸۲ تست آفلاین موفق.",
    highlights: [
      "مسیریابی هوشمند ۲۱ ابزار با دروازه مجوز A/B/C و امضای HMAC-SHA256.",
      "چرخه اجرا + راستی‌آزمایی بازخوانی (Read-Back Verify) و تلاش مجدد خودکار.",
      "پشتیبانی از Ollama، Gemini، OpenAI و OpenRouter با ۳۸۲ تست آفلاین موفق.",
    ],
    badges: ["محلی / دسکتاپ", "۳۸۲ تست موفق"],
    accessNote: "نسخه محلی بدون مخزن عمومی",
    plateCaption: "چیدمان مسیریاب ۲۱ ابزار، دروازه مجوز HMAC-SHA256 و چرخه راستی‌آزمایی بازخوانی.",
  },
  "social-media-data-api": {
    title: "API داده‌های شبکه‌های اجتماعی (Social Media Data API)",
    kicker: "بک‌اند API · مهندسی داده",
    summary:
      "یک REST API مستقر روی لینوکس که حدود ۴۰۰٬۰۰۰ ردیف خروجی اکسل شبکه‌های اجتماعی را به اندپوینت‌های قابل جست‌وجو تبدیل می‌کند.",
    description:
      "سرویس بک‌اند با پایتون، FastAPI و SQLite برای ورود دسته‌ای فایل‌های اکسل حجیم و ارائه اندپوینت‌های صفحه‌بندی، فیلتر کانال و تاریخ، جست‌وجوی سریع و آمارهای تحلیلی.",
    highlights: [
      "ورود دسته‌ای (Batched Import) حدود ۴۰۰٬۰۰۰ رکورد از فایل‌های خروجی Excel به SQLite.",
      "اندپوینت‌های FastAPI برای صفحه‌بندی رکوردها، فیلتر کانال/تاریخ، جست‌وجو و آمار.",
      "پیاده‌سازی کامل و استقرار روی سرور لینوکس.",
    ],
    badges: ["ساخت تکمیل‌شده", "Backend"],
    accessNote: "سرویس محلی / بدون مخزن عمومی",
    plateCaption: "ورود دسته‌ای خروجی‌های اکسل به دیتابیس SQLite و ارائه اندپوینت‌های FastAPI.",
  },
  "smart-dimension-tool": {
    title: "ابزار اندازه‌گذاری هوشمند 3ds Max (Smart Dimension Tool)",
    kicker: "ابزار سه‌بعدی · اتوماسیون هندسه · نسخه v119",
    summary:
      "ابزار ده‌هزارخطی پایتون که اندازه‌گذاری‌های زنده را به‌صورت پویا به هندسهٔ اشیا داخل Autodesk 3ds Max متصل نگه می‌دارد.",
    description:
      "پلاگین پیشرفتهٔ پایتون (pymxs، qtmax و PySide) برای خط‌کش طول، زاویه، قوس، مساحت و حجم با Undo/Redo کامل و پیشنهاد خودکار اندازه‌گذاری (هیوریستیک + رتبه‌بندی اختیاری OpenAI/Gemini). کد بازبینی شده و اجرای زنده داخل 3ds Max در انتظار تأیید نهایی است.",
    highlights: [
      "اتصال زنده ابعاد (طول، زاویه، قوس، مساحت و حجم) به تغییرات هندسه در 3ds Max.",
      "پشتیبانی از Undo/Redo و ابعادگذاری خودکار هیوریستیک + رتبه‌بندی اختیاری LLM.",
      "نسخه v119 کدنویسی و بازبینی شده (اجرای زنده در محیط 3ds Max تأییدنشده).",
    ],
    badges: ["بازبینی کد v119", "CAD / 3D"],
    plateCaption: "اتصال زنده اندازه‌گذاری‌ها به هندسه سه‌بعدی، خط‌کش و پنل اندازه‌گیری خودکار.",
  },
  "arduino-smart-greenhouse": {
    title: "گلخانه هوشمند آردوینو (Arduino Smart Greenhouse)",
    kicker: "نمونه اولیه سخت‌افزار IoT · بینایی ماشین",
    summary:
      "نمونه اولیه کارای گلخانه هوشمند با آردوینو به همراه مدل سبک CNN برای تشخیص برگ‌های زرد گیاه.",
    description:
      "سیستم کنترل گلخانه مبتنی بر Arduino UNO با سنسورهای DHT11، رطوبت خاک و اولتراسونیک، رله‌های پمپ و فن، نمایشگر LCD و ماژول وای‌فای ESP8266 همراه با اسکچ مدل سبک TensorFlow CNN برای تشخیص زردی برگ.",
    highlights: [
      "یکپارچه‌سازی سنسورهای دما/رطوبت، رطوبت خاک و اولتراسونیک روی Arduino UNO.",
      "کنترل خودکار رله‌های پمپ آب و فن، نمایشگر LCD و ارتباط وای‌فای ESP8266.",
      "طراحی مدل سبک TensorFlow CNN برای طبقه‌بندی سلامت و زردی برگ گیاه.",
    ],
    badges: ["نمونه اولیه کارا", "IoT + Vision"],
    plateCaption: "سیم‌بندی سنسورها و عملگرها روی Arduino UNO به همراه مدل سبک CNN.",
  },
  hampa: {
    title: "همپا (Hampa)",
    kicker: "گرافیک تعاملی · نمونه اولیه حیوان خانگی مجازی",
    summary:
      "یک روباه مجازی دوبعدی رندرشده با شیدرهای WebGL به همراه لایه پشتیبان Canvas2D برای نمایش بدون وقفه.",
    description:
      "پروژه گرافیک تعاملی آفلاین‌محور با مش ۲۸×۲۸، ردیابی نگاه چشم با شیدر GLSL و ریگ دم ۷۲×۸؛ دارای فال‌بک خودکار به Canvas2D در دستگاه‌هایی که شتاب‌دهنده WebGL ندارند.",
    highlights: [
      "رندرینگ روباه مجازی روی مش ۲۸×۲۸ با شیدرهای اختصاصی WebGL / GLSL.",
      "ردیابی زنده نگاه چشم در شیدر و انیمیشن فیزیکی دم با ریگ ۷۲×۸.",
      "پشتیبانی خودکار Canvas2D و معماری کاملاً آفلاین‌محور.",
    ],
    badges: ["نمونه اولیه", "WebGL / GLSL"],
    accessNote: "مخزن خصوصی (لینک عمومی ندارد)",
    plateCaption: "مش ۲۸×۲۸ صورت روباه، ردیابی چشم در شیدر GLSL و ریگ دم ۷۲×۸ با فال‌بک Canvas2D.",
  },
};
