export type ProjectCategory = "all" | "games" | "software";

export interface FeaturedProject {
  id: string;
  year: string;
  category: Exclude<ProjectCategory, "all">;
  typeLabel: string;
  title: string;
  tagline: string;
  desc: string;
  highlights: string[];
  tags: string[];
  image?: string;
  previewKey?: "sispemtb" | "overlay" | "web-masjid" | "xthreads";
  demo: string;
  code: string;
  accent: string;
  featured?: boolean;
}

export interface OtherProject {
  id: string;
  index: string;
  year: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  current: boolean;
  type: string;
  desc: string;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  code: string;
  accent: string;
  dot: string;
  items: string[];
}

export type CertificateGroup = "all" | "certification" | "webinar";

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  year: string;
  issued: string;
  expires?: string;
  group: Exclude<CertificateGroup, "all">;
  category: string;
  desc: string;
  skills?: string[];
  driveUrl: string;
  accent: string;
}

export const PROFILE = {
  brand: "RiiFahri",
  fullName: "Muhammad Fahri Ramadhan",
  shortName: "Fahri",
  phonetic: "/fah·ri/",
  location: "Depok, Indonesia",
  timezone: "Asia/Jakarta",
  email: "riiwayatdev@gmail.com",
  cvUrl: "/CV.pdf",
  github: "https://github.com/FhriiPhri",
  linkedin: "https://www.linkedin.com/in/muhammad-fahri-ramadhan-8886a337a",
  roles: [
    "Software Engineer",
    "Web Developer",
    "Unity Game Developer",
    "QA Engineer",
  ],
  heroSummary:
    "Lulusan Teknik Perangkat Lunak & Pengembangan Game yang membangun pengalaman web, mobile, dan game 3D yang rapi, responsif, dan terasa hidup.",
  marqueeItems: [
    "Next.js",
    "React",
    "TypeScript",
    "Unity 6 (C#)",
    "Laravel",
    "Flutter & Dart",
    "Tailwind CSS",
    "REST API",
    "MySQL",
    "Quality Assurance",
    "OBS Studio",
    "Figma",
  ],
};

export const STATS = [
  { value: 10, suffix: "+", label: "Projects Built" },
  { value: 2, suffix: "", label: "Internships" },
  { value: 3, suffix: "×", label: "Game Exhibitions" },
  { value: 15, suffix: "+", label: "Tech & Tools" },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "dwell",
    year: "2026",
    category: "games",
    typeLabel: "3D Horror Game",
    title: "Dwell: The Middle Unit",
    tagline: "Atmospheric psychological horror set in an Indonesian kontrakan.",
    desc: "Game psychological horror 3D yang dibangun menggunakan Unity 6 dengan latar kontrakan khas Indonesia, menonjolkan pencahayaan atmosferik dan tensi lingkungan yang intens.",
    highlights: [
      "Environment 3D bergaya kontrakan lokal Indonesia",
      "Dynamic lighting & horror pacing di Unity 6",
      "Dipamerkan pada pameran karya sekolah",
    ],
    tags: ["Unity 6", "C#", "3D Horror", "Level Design"],
    image: "/images/MIDDLE.png",
    demo: "#",
    code: "#",
    accent: "#e63946",
    featured: true,
  },
  {
    id: "behind-the-laundry",
    year: "2025",
    category: "games",
    typeLabel: "3D Horror Game",
    title: "Behind The Laundry",
    tagline: "Night-shift horror experience inside a 24-hour laundromat.",
    desc: "Game horror 3D dengan atmosfer malam hari di sebuah tempat laundry 24 jam. Menghadirkan nuansa sepi, pencahayaan neon kontras, dan eksplorasi cerita yang mencekam.",
    highlights: [
      "UI menu utama atmosferik & lingkungan malam 24 jam",
      "Desain pencahayaan neon & vending machine scene",
      "Dikembangkan menggunakan Unity & C#",
    ],
    tags: ["Unity", "C#", "3D Horror", "UI/UX"],
    image: "/images/BTL.png",
    demo: "#",
    code: "#",
    accent: "#f97316",
    featured: true,
  },
  {
    id: "dont-disturb",
    year: "2026",
    category: "games",
    typeLabel: "Story Horror",
    title: "Don't Disturb",
    tagline: "Short psychological horror about family communication.",
    desc: "Game psychological horror pendek bertema komunikasi keluarga, menggabungkan desain interior kostan yang realistis dengan narasi yang dekat dengan keseharian.",
    highlights: [
      "Detail aset kostan khas Indonesia (dapur & kamar mandi)",
      "Alur cerita singkat berbasis eksplorasi & interaksi",
      "Dibangun dengan Unity 6 Input System & modular prefabs",
    ],
    tags: ["Unity 6", "C#", "Story Game"],
    image: "/images/DND.png",
    demo: "#",
    code: "#",
    accent: "#8b5cf6",
  },
  {
    id: "sispemtb",
    year: "2026",
    category: "software",
    typeLabel: "Fullstack & Mobile",
    title: "SispemTB",
    tagline: "Integrated laboratory borrowing system for web & mobile.",
    desc: "Sistem peminjaman laboratorium terintegrasi berbasis Laravel sebagai backend REST API dan Flutter untuk aplikasi mobile, lengkap dengan pencatatan status peminjaman real-time.",
    highlights: [
      "REST API terstruktur menggunakan Laravel & MySQL",
      "Client mobile lintas platform berbasis Flutter",
      "Manajemen jadwal & status persetujuan lab",
    ],
    tags: ["Laravel", "Flutter", "REST API", "MySQL"],
    previewKey: "sispemtb",
    demo: "#",
    code: "#",
    accent: "#3b82f6",
  },
  {
    id: "overlay",
    year: "2026",
    category: "software",
    typeLabel: "Broadcast Tool",
    title: "Overlay Kajian Islami",
    tagline: "Custom OBS Studio live streaming graphics suite.",
    desc: "Paket overlay live streaming OBS lengkap dengan running text, lower third speaker, countdown timer, serta tata letak siaran responsif berbasis web untuk kajian.",
    highlights: [
      "Browser-source ringan siap pakai di OBS Studio",
      "Running text, lower third, & countdown timer dinamis",
      "Digunakan untuk operasional siaran langsung RISMA",
    ],
    tags: ["HTML", "CSS", "JavaScript", "OBS Studio"],
    previewKey: "overlay",
    demo: "#",
    code: "https://github.com/RiiDev/overlay-kajian-islam",
    accent: "#10b981",
  },
  {
    id: "web-masjid",
    year: "2025",
    category: "software",
    typeLabel: "Web Application",
    title: "Web Masjid",
    tagline: "Modern information portal & prayer schedule website.",
    desc: "Website informasi masjid dengan tampilan modern, bersih, dan responsif untuk menyajikan jadwal kegiatan, pengumuman jamaah, serta informasi keuangan dengan mudah diakses.",
    highlights: [
      "Layout mobile-first yang ringan & mudah dibaca",
      "Struktur informasi jadwal & agenda masjid",
      "Dibangun dengan HTML, CSS, & JavaScript modern",
    ],
    tags: ["JavaScript", "HTML", "CSS"],
    previewKey: "web-masjid",
    demo: "#",
    code: "https://github.com/RiiDev/web-masjid",
    accent: "#f59e0b",
  },
  {
    id: "xthreads",
    year: "2025",
    category: "software",
    typeLabel: "Mobile App",
    title: "XThreads Mobile",
    tagline: "Clean social-feed mobile UI built with Flutter.",
    desc: "Aplikasi mobile berbasis Flutter yang mengedepankan desain antarmuka modern, navigasi responsif, serta interaksi feed yang halus dan nyaman digunakan.",
    highlights: [
      "Komponen UI modular & reusable di Flutter",
      "Tipografi kontras tinggi dan spacing konsisten",
      "Arsitektur siap dihubungkan ke backend API",
    ],
    tags: ["Flutter", "Dart", "Mobile UI"],
    previewKey: "xthreads",
    demo: "#",
    code: "https://github.com/RiiDev/xthreads-mobile",
    accent: "#0ea5e9",
  },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    id: "api-alquran",
    index: "01",
    year: "2024",
    title: "API Al-Quran",
    desc: "Eksperimen konsumsi dan parsing data API sederhana menggunakan bahasa C++.",
    tags: ["C++"],
  },
  {
    id: "food",
    index: "02",
    year: "2024",
    title: "Food App",
    desc: "Aplikasi latihan pemesanan dan manajemen menu makanan berbasis C++.",
    tags: ["C++"],
  },
  {
    id: "brick",
    index: "03",
    year: "2024",
    title: "Brick Breaker Game",
    desc: "Implementasi ulang game arcade klasik Brick Breaker dengan logika collision di C++.",
    tags: ["C++", "Game Logic"],
  },
  {
    id: "php",
    index: "04",
    year: "2024",
    title: "PHP DDG",
    desc: "Website CRUD sederhana menggunakan PHP Native dan fondasi struktur web backend.",
    tags: ["PHP", "MySQL"],
  },
  {
    id: "calc",
    index: "05",
    year: "2024",
    title: "Kalkulator Web",
    desc: "Kalkulator interaktif dengan UI minimalis berbasis HTML, CSS, dan JavaScript.",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    id: "newyear",
    index: "06",
    year: "2025",
    title: "Project Tahun Baru",
    desc: "Halaman mini bertema perayaan tahun baru dengan animasi CSS ringan.",
    tags: ["HTML", "CSS"],
  },
];

export const EDUCATION = {
  school: "SMK Taruna Bhakti",
  major: "Teknik Perangkat Lunak & Pengembangan Game",
  period: "Jul 2023 – Jun 2026",
  score: "84.95 / 100",
  location: "Depok, Jawa Barat",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "IMP Studio Indonesia",
    role: "Quality Assurance Intern",
    period: "Sep 2025 – Feb 2026",
    current: false,
    type: "Internship",
    desc: "Melakukan software testing pada Project Pronia PLN, mereview ratusan dokumen Project AHU, menyusun laporan hasil pengujian, serta berkolaborasi erat dengan tim QA & developer.",
    tags: ["Manual Testing", "Test Reports", "Document Review"],
  },
  {
    company: "IMP Studio Indonesia",
    role: "Web Developer Intern",
    period: "Aug 2025 – Sep 2025",
    current: false,
    type: "Internship",
    desc: "Mengembangkan fitur baru berbasis Laravel, melakukan bug fixing, optimalisasi performa aplikasi, serta deployment bersama tim developer.",
    tags: ["Laravel", "PHP", "Bug Fixing", "Deployment"],
  },
  {
    company: "RISMA DKM Nurul Huda",
    role: "Streaming Operator",
    period: "Mar 2025 – Present",
    current: true,
    type: "Volunteer",
    desc: "Mengelola live streaming menggunakan OBS Studio, merancang overlay siaran, running text, serta monitoring kualitas audio dan video secara langsung.",
    tags: ["OBS Studio", "Live Production", "Overlay Design"],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-toeic",
    index: "01",
    title: "Sertifikat TOEIC",
    issuer: "TOEIC Program",
    year: "2026",
    issued: "Jun 2026",
    expires: "Jun 2036",
    group: "certification",
    category: "Language",
    desc: "Sertifikat kemampuan Bahasa Inggris untuk kebutuhan akademik dan lingkungan kerja profesional.",
    skills: ["English"],
    driveUrl: "https://drive.google.com/file/d/1eE-o28rPDMixGpccRr3jR3UcIfBlb3EB/view",
    accent: "#10b981",
  },
  {
    id: "cert-ukk",
    index: "02",
    title: "Sertifikat Uji Kompetensi Keahlian (UKK)",
    issuer: "SMK Taruna Bhakti",
    year: "2026",
    issued: "Mei 2026",
    expires: "Mei 2029",
    group: "certification",
    category: "Competency",
    desc: "Sertifikat uji kompetensi keahlian jurusan Teknik Perangkat Lunak dan Pengembangan Game.",
    skills: ["Laravel", "Tailwind CSS"],
    driveUrl: "https://drive.google.com/file/d/1KhEvkigIDtr9e_Z_h7Xs5CnHZIyOa0Nz/view",
    accent: "#e63946",
  },
  {
    id: "cert-azure-data",
    index: "03",
    title: "Microsoft Certified Azure Data Fundamentals",
    issuer: "Microsoft",
    year: "2026",
    issued: "Jun 2026",
    expires: "Jun 2036",
    group: "certification",
    category: "Cloud & Data",
    desc: "Sertifikasi fundamental konsep data, database relasional dan non-relasional di ekosistem Azure.",
    skills: ["MySQL", "PhpMyAdmin"],
    driveUrl: "https://drive.google.com/file/d/1XwfJBvUg7-dqmMXrycZ1bFwYDKU1KI2b/view",
    accent: "#0ea5e9",
  },
  {
    id: "cert-mos",
    index: "04",
    title: "Sertifikat Microsoft Office Specialist (MOS)",
    issuer: "Microsoft",
    year: "2026",
    issued: "Jun 2026",
    expires: "Jun 2036",
    group: "certification",
    category: "Certification",
    desc: "Sertifikasi kemahiran produktivitas dan pengoperasian aplikasi Microsoft Office.",
    skills: ["Microsoft Office"],
    driveUrl: "https://drive.google.com/file/d/1UL5PJatrPlabSNeBRsIU9f9Qd70d7Wj-/view",
    accent: "#3b82f6",
  },
  {
    id: "cert-pkl",
    index: "05",
    title: "Sertifikat Praktik Kerja Lapangan (PKL)",
    issuer: "SMK Taruna Bhakti",
    year: "2026",
    issued: "Jun 2026",
    expires: "Jun 2036",
    group: "certification",
    category: "Internship",
    desc: "Bukti penyelesaian Praktik Kerja Lapangan sebagai Quality Assurance dan Web Developer Intern.",
    skills: ["Quality Assurance", "Laravel"],
    driveUrl: "https://drive.google.com/file/d/1HSki2paN3qCs5V0cchRkH_a7pJr6OhOo/view",
    accent: "#8b5cf6",
  },
  {
    id: "cert-codelamp-multiplayer",
    index: "06",
    title: 'GameDev Webinar "Building Multiplayer Games Networking for Beginners"',
    issuer: "Codelamp Indonesia",
    year: "2025",
    issued: "Nov 2025",
    expires: "Des 2035",
    group: "webinar",
    category: "Webinar",
    desc: "Webinar dasar arsitektur dan networking untuk pengembangan game multiplayer.",
    driveUrl: "https://drive.google.com/file/d/1BploIDnwlTgIb3ErrORqZQPsAEQmXMCq/view",
    accent: "#f59e0b",
  },
  {
    id: "cert-codelamp-3d-opt",
    index: "07",
    title: 'GameDev Webinar "3D Optimization 101 - Bikin Aset Game Ringan, Cepat, dan Tetap Keren!"',
    issuer: "Codelamp Indonesia",
    year: "2025",
    issued: "Nov 2025",
    expires: "Des 2035",
    group: "webinar",
    category: "Webinar",
    desc: "Webinar teknik optimasi aset 3D agar performa game tetap ringan dan responsif.",
    driveUrl: "https://drive.google.com/file/d/1TcyCdZIOgRHkA0NEIbOoh73xwvJT5MP6/view",
    accent: "#f97316",
  },
  {
    id: "cert-codelamp-ctf-osint",
    index: "08",
    title: 'GameDev Webinar "How to Tackle Hard Challenges in CTF OSINT Case Studies from Cyber Battle X 2025"',
    issuer: "Codelamp Indonesia",
    year: "2025",
    issued: "Okt 2025",
    expires: "Des 2035",
    group: "webinar",
    category: "Webinar",
    desc: "Studi kasus dan strategi penyelesaian tantangan CTF OSINT dari Cyber Battle X 2025.",
    driveUrl: "https://drive.google.com/file/d/1sVVLqm23ZpDvAwucMb7XpeZaeZe2gvZG/view",
    accent: "#eab308",
  },
  {
    id: "cert-codelamp-color-mood",
    index: "09",
    title: 'GameDev Webinar "Color, Mood, and Storytelling"',
    issuer: "Codelamp Indonesia",
    year: "2025",
    issued: "Okt 2025",
    expires: "Des 2035",
    group: "webinar",
    category: "Webinar",
    desc: "Building Emotion Through 2D Game Art — penggunaan warna dan mood dalam visual game.",
    driveUrl: "https://drive.google.com/file/d/1vPCSY-kr8iEE2eKCb2nVxcHNH8pD4-1r/view",
    accent: "#ec4899",
  },
  {
    id: "cert-codelamp-roadmap",
    index: "10",
    title: 'GameDev Webinar "From Vision to Version 1.0: Roadmapping Your Game Effectively"',
    issuer: "Codelamp Indonesia",
    year: "2025",
    issued: "Agt 2025",
    expires: "Des 2035",
    group: "webinar",
    category: "Webinar",
    desc: "Strategi perencanaan dan penyusunan roadmap pengembangan game dari konsep hingga rilis v1.0.",
    driveUrl: "https://drive.google.com/file/d/1qSgyyiL1ynLPwNg5kn8FHRU5KtooRX0s/view",
    accent: "#f59e0b",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    code: "01",
    accent: "text-sky-600 dark:text-sky-400",
    dot: "#0ea5e9",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML", "CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    code: "02",
    accent: "text-blue-600 dark:text-blue-400",
    dot: "#3b82f6",
    items: ["Laravel", "PHP", "REST API", "MySQL", "C++"],
  },
  {
    id: "mobile-game",
    label: "Mobile & Game",
    code: "03",
    accent: "text-[#d62839] dark:text-[#ff6b77]",
    dot: "#e63946",
    items: ["Unity 6", "C#", "Flutter", "Dart", "Level Design"],
  },
  {
    id: "tools",
    label: "QA & Tools",
    code: "04",
    accent: "text-emerald-600 dark:text-emerald-400",
    dot: "#10b981",
    items: ["Software Testing", "Quality Assurance", "Git", "GitHub", "OBS Studio", "Figma"],
  },
];