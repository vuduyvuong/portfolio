export type Locale = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  category: string;
  period?: string;
  role: LocalizedText;
  description: LocalizedText;
  highlights?: {
    vi: string[];
    en: string[];
  };
  techStack: string[];
  image?: string;
  images?: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface SkillGroup {
  category: LocalizedText;
  items: string[];
}

export interface TimelineItem {
  period?: string;
  title: LocalizedText;
  organization: LocalizedText;
  location?: LocalizedText;
  summary?: LocalizedText;
  bullets?: {
    vi: string[];
    en: string[];
  };
}

export interface Competition {
  id: string;
  title: LocalizedText;
  organizer: LocalizedText;
  date?: string;
  award?: LocalizedText;
  role?: LocalizedText;
  description: LocalizedText;
  image?: string;
  images?: string[];
  tags?: string[];
}

/**
 * =====================================================================
 * DỮ LIỆU PORTFOLIO & CV — CHỈ CHỨA THÔNG TIN ĐÃ ĐƯỢC XÁC MINH
 * =====================================================================
 */
export const portfolioData = {
  personal: {
    name: "Vũ Duy Vương",
    shortName: "Duy Vương",
    initials: "VV",
    avatar: "/avatar.jpg", // Đặt ảnh vào public/avatar.jpg (tự hiện monogram VV nếu chưa có)
    role: {
      vi: "Backend Developer Intern / Fresher (Java / Spring Boot)",
      en: "Backend Developer Intern / Fresher (Java / Spring Boot)",
    },
    headline: {
      vi: "Định hướng phát triển Backend với Java, Spring Boot và cơ sở dữ liệu SQL.",
      en: "Aspiring Backend Developer focused on Java, Spring Boot, and SQL databases.",
    },
    bio: {
      vi: "Sinh viên Khoa Công nghệ Thông tin – Trường Đại học Đông Á (khóa 2023 – 2027), thành viên CLB Technology. Định hướng phát triển Backend với Java, Spring Boot và SQL (MySQL / PostgreSQL), đang tìm kiếm cơ hội Thực tập sinh / Fresher Backend tại Đà Nẵng.",
      en: "Information Technology student at Dong A University (Class of 2023 – 2027) and member of the Technology Club. Focused on Backend development with Java, Spring Boot, and SQL (MySQL / PostgreSQL), seeking a Backend Intern / Fresher opportunity in Da Nang.",
    },
    statusText: {
      vi: "Đang tìm kiếm cơ hội · Intern / Fresher Backend (Java / Spring Boot)",
      en: "Open to work · Backend Intern / Fresher (Java / Spring Boot)",
    },
    location: {
      vi: "37 Trương Quang Giao, Đà Nẵng",
      en: "37 Truong Quang Giao, Da Nang, Vietnam",
    },
    email: "vuduyvuong.dev@gmail.com",
    phone: "0337702409",
    github: "https://github.com/vuduyvuong",
    portfolioUrl: "", // Tự lấy domain đang mở khi deploy trên Vercel (hoặc điền link cố định tại đây)
    linkedin: "",
  },

  quickStats: [
    {
      label: { vi: "Định hướng", en: "Focus" },
      value: { vi: "Backend / Full-stack", en: "Backend / Full-stack" },
    },
    {
      label: { vi: "Công nghệ chính", en: "Core Stack" },
      value: { vi: "Java · Spring Boot · NestJS", en: "Java · Spring Boot · NestJS" },
    },
    {
      label: { vi: "Cơ sở dữ liệu", en: "Databases" },
      value: { vi: "PostgreSQL · MySQL · Redis", en: "PostgreSQL · MySQL · Redis" },
    },
    {
      label: { vi: "Hoạt động", en: "Community" },
      value: { vi: "CLB Technology", en: "Technology Club" },
    },
  ],

  projects: [
    {
      id: "ellearn-ielts",
      title: {
        vi: "Ellearn IELTS — Nền tảng học IELTS tích hợp AI đa phương thức",
        en: "Ellearn IELTS — Multimodal AI-Powered IELTS Learning Platform",
      },
      category: "Fullstack",
      period: "2026",
      role: {
        vi: "Full-stack Developer (End-to-End / Solo Project)",
        en: "Full-stack Developer (End-to-End / Solo Project)",
      },
      description: {
        vi: "Tự thiết kế kiến trúc và triển khai trọn vẹn hệ thống Production từ Frontend (27 routes), Backend REST API (17 modules), Database schema & migration, tích hợp Google Gemini AI đa phương thức đến bảo mật và tối ưu hiệu năng.",
        en: "Architected and shipped an end-to-end production platform spanning 27 Frontend routes, 17 Backend REST API modules, database schema & migrations, multimodal Google Gemini AI integration, security, and performance optimization.",
      },
      highlights: {
        vi: [
          "Frontend (27 routes): Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, TanStack React Query, Zustand, NextAuth.js, Recharts và PWA.",
          "Backend REST API (17 modules): NestJS 11, TypeScript, Prisma ORM, Zod, Passport JWT, bcryptjs, Redis (ioredis + in-memory fallback) và msedge-tts.",
          "Database & AI: PostgreSQL (Neon, pg_trgm GIN full-text/fuzzy index), Google Gemini API (RAG AI Tutor, Vision OCR dịch ảnh qua camera, từ điển song ngữ Anh–Việt).",
          "Deploy & Tích hợp: Vercel (sin1), Render (Singapore), Neon PostgreSQL, Resend (email đặt lại mật khẩu) và VietQR EMVCo.",
        ],
        en: [
          "Frontend (27 routes): Built with Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, TanStack React Query, Zustand, NextAuth.js, Recharts, and PWA.",
          "Backend REST API (17 modules): Developed with NestJS 11, TypeScript, Prisma ORM, Zod, Passport JWT, bcryptjs, Redis (ioredis + in-memory fallback), and msedge-tts.",
          "Database & AI: PostgreSQL (Neon with pg_trgm GIN full-text/fuzzy indexing) and Google Gemini API (RAG AI Tutor, camera Vision OCR translation, bilingual EN–VI dictionary).",
          "Deployment & Integrations: Production deployment on Vercel (sin1), Render (Singapore), Neon PostgreSQL, Resend (password reset emails), and VietQR EMVCo.",
        ],
      },
      techStack: [
        "Next.js 16",
        "React 19",
        "NestJS 11",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "Gemini AI",
        "Tailwind CSS 4",
      ],
      image: "/projects/ellearn-ielts/banner-wide.webp",
      images: [
        "/projects/ellearn-ielts/banner-wide.webp",
        "/projects/ellearn-ielts/ai-features.webp",
        "/projects/ellearn-ielts/og-overview.png",
        "/projects/ellearn-ielts/card-2x3.webp",
        "/projects/ellearn-ielts/card-vertical.webp",
        "/projects/ellearn-ielts/logo-emblem.webp",
      ],
      demoUrl: "https://ellearn-ielts.vercel.app/",
    },
    {
      id: "cutlab-studio",
      title: {
        vi: "CutLab Studio — Photobooth AI nhận diện cử chỉ tay thời gian thực",
        en: "CutLab Studio — Real-time Hand-Gesture AI Photobooth",
      },
      category: "AI / Web",
      period: "2026",
      role: {
        vi: "Frontend & Computer Vision Developer",
        en: "Frontend & Computer Vision Developer",
      },
      description: {
        vi: "Ứng dụng chụp ảnh và ghép khung 100% client-side (privacy-first) chạy mô hình MediaPipe Hands (WASM/WebGL) trực tiếp trên trình duyệt, nhận diện cử chỉ tay theo thời gian thực và xử lý ảnh HD cấp độ pixel bằng Canvas 2D.",
        en: "100% client-side, privacy-first photobooth running MediaPipe Hands (WASM/WebGL) directly in the browser for real-time hand-gesture capture and pixel-level HD Canvas 2D compositing.",
      },
      highlights: {
        vi: [
          "Hand Landmark Detection & Gesture State Machine (useHandGesture.ts): Suy luận ML phía client theo dõi 21 điểm khớp bàn tay trên WebRTC (requestAnimationFrame); phân loại cử chỉ ✋ / ✌️ theo hình học khớp (TIP/PIP), lọc chống nhiễu (950ms hold, 3.5s cooldown) và vẽ đồ thị xương 21 điểm lên <canvas> lật gương.",
          "Pixel-level Canvas 2D Compositing (compositor.ts): Đọc buffer RGBA (getImageData) để tự phân loại khung PNG trong suốt/nền đặc; xử lý crop aspect-fill, clipping hình học (rounded & octagonal chamfer) và đồng bộ 8 bộ lọc màu khi xuất ảnh PNG HD (1024×1536 / 1200×1800).",
          "WebRTC, Web Audio API & CI/CD: Tổng hợp tiếng đếm ngược & màn trập bằng Web Audio API (sóng sin + bandpass white noise không cần file audio), kiến trúc 100% client-side bảo mật quyền riêng tư và deploy tự động qua GitHub + Vercel.",
        ],
        en: [
          "Real-time Hand Landmark Detection & State Machine (useHandGesture.ts): Client-side MediaPipe Hands (WASM/WebGL) tracking 21 landmarks over WebRTC; geometric ✋ / ✌️ gesture classification (TIP/PIP joints), temporal filtering (950ms hold, 3.5s cooldown), and mirrored 21-point <canvas> skeleton overlay.",
          "Pixel-level Canvas 2D Compositing (compositor.ts): Direct RGBA alpha-channel probing (getImageData) to auto-detect transparent vs. solid PNG frames; aspect-fill cropping, rounded & octagonal chamfer clipping, and 8 non-destructive filters synced to HD PNG export (1024×1536 / 1200×1800).",
          "WebRTC, Web Audio API & CI/CD: Synthesized countdown and shutter sound effects via Web Audio API (sine wave + bandpass white noise, zero audio assets), 100% client-side privacy-first architecture, automated GitHub + Vercel deployment.",
        ],
      },
      techStack: [
        "TypeScript",
        "MediaPipe Hands",
        "WASM / WebGL",
        "Canvas 2D",
        "WebRTC",
        "Web Audio API",
        "Vercel",
      ],
      image: "/projects/cutlab-studio.png",
      images: [
        "/projects/cutlab-studio.png",
        "/projects/cutlab-studio/cover.svg",
        "/projects/cutlab-studio/logo.svg",
      ],
      demoUrl: "https://cutlab-studio.vercel.app",
    },
    {
      id: "babycry-vedc-2026",
      title: {
        vi: "BabyCry (CrySense Team) — Cuộc thi VEDC 2026",
        en: "BabyCry (CrySense Team) — VEDC 2026 Competition",
      },
      category: "Embedded",
      period: "10/2026",
      role: {
        vi: "Phần cứng & Lập trình nhúng",
        en: "Hardware & Embedded Programming",
      },
      description: {
        vi: "Sản phẩm dự thi Cuộc thi Thiết kế Điện tử Việt Nam (VEDC 2026) — lọt Top 9 đội thi Khu vực Miền Trung (Top 36 toàn quốc) và tham dự Vòng Bán kết Khu vực Miền Trung tại VKU Đà Nẵng.",
        en: "Entry for the Vietnam Electronics Design Competition (VEDC 2026) — ranked among the Top 9 teams in the Central Region (Top 36 nationwide) and competed in the Central Region Semifinals hosted at VKU Da Nang.",
      },
      highlights: {
        vi: [
          "Trực tiếp đảm nhiệm mảng phần cứng và lập trình nhúng cho thiết bị CrySense (BabyCry).",
          "Lập trình, tích hợp và kiểm thử thiết bị trên nền tảng Arduino IDE.",
          "Cùng CrySense Team trình bày và demo phần cứng trực tiếp trước Hội đồng Giám khảo Vòng Bán kết Khu vực Miền Trung.",
        ],
        en: [
          "Directly responsible for hardware implementation and embedded firmware for the CrySense (BabyCry) device.",
          "Developed, integrated, and tested embedded code using Arduino IDE.",
          "Presented and live-demoed the hardware prototype with CrySense Team before the Central Region Semifinals jury.",
        ],
      },
      techStack: ["Arduino IDE", "Embedded", "Hardware"],
      image: "/competitions/vedc-2026/_MG_7465.jpg",
      images: [
        "/competitions/vedc-2026/_MG_7465.jpg",
        "/competitions/vedc-2026/team-certificate.jpg",
        "/competitions/vedc-2026/stage-award.jpg",
        "/competitions/vedc-2026/group.jpg",
      ],
    },
  ] as Project[],

  skills: [
    {
      category: {
        vi: "Backend & API",
        en: "Backend & APIs",
      },
      items: [
        "Java",
        "Spring Boot",
        "NestJS 11",
        "TypeScript",
        "RESTful API",
        "Prisma ORM",
        "Passport JWT",
        "Zod",
      ],
    },
    {
      category: {
        vi: "Frontend",
        en: "Frontend",
      },
      items: [
        "Next.js 16",
        "React 19",
        "Tailwind CSS 4",
        "TanStack React Query",
        "Zustand",
        "NextAuth.js",
        "Canvas 2D",
        "WebRTC / Web Audio API",
        "PWA",
      ],
    },
    {
      category: {
        vi: "Cơ sở dữ liệu & AI",
        en: "Databases & AI",
      },
      items: [
        "PostgreSQL (Neon, pg_trgm)",
        "MySQL",
        "Redis (ioredis)",
        "Google Gemini API (RAG / Vision OCR)",
        "MediaPipe Hands (WASM/WebGL)",
      ],
    },
    {
      category: {
        vi: "Deploy, Công cụ & Nhúng",
        en: "Deploy, Tools & Embedded",
      },
      items: [
        "Git",
        "GitHub",
        "GitLab",
        "Postman",
        "Vercel",
        "Render",
        "Resend",
        "Arduino IDE",
      ],
    },
  ] as SkillGroup[],

  education: [
    {
      period: "2023 – 2027",
      title: {
        vi: "Khoa Công nghệ Thông tin",
        en: "Faculty of Information Technology",
      },
      organization: {
        vi: "Trường Đại học Đông Á",
        en: "Dong A University",
      },
      location: {
        vi: "Đà Nẵng",
        en: "Da Nang, Vietnam",
      },
      summary: {
        vi: "Học lực: Khá · Danh hiệu Sinh viên Giỏi năm 2026",
        en: "Academic Standing: Good · Good Student Award 2026",
      },
      bullets: {
        vi: [
          "Đạt danh hiệu Sinh viên Giỏi năm 2026.",
        ],
        en: [
          "Awarded Good Student (Sinh viên Giỏi) title in 2026.",
        ],
      },
    },
  ] as TimelineItem[],

  activities: [
    {
      period: "2026 – Nay",
      title: {
        vi: "Thành viên CLB Technology",
        en: "Member — Technology Club",
      },
      organization: {
        vi: "Trường Đại học Đông Á",
        en: "Dong A University",
      },
      location: {
        vi: "Đà Nẵng",
        en: "Da Nang",
      },
    },
  ] as TimelineItem[],

  competitions: [
    {
      id: "vedc-2026-crysense",
      title: {
        vi: "Cuộc thi Thiết kế Điện tử Việt Nam (VEDC 2026) — Dự án BabyCry",
        en: "Vietnam Electronics Design Competition (VEDC 2026) — BabyCry",
      },
      organizer: {
        vi: "Hội Vô tuyến – Điện tử Việt Nam (REV) & Trường ĐH CNTT và Truyền thông Việt – Hàn (VKU)",
        en: "Radio & Electronics Association of Vietnam (REV) & VKU",
      },
      date: "24/10/2026",
      award: {
        vi: "Top 9 Miền Trung · Top 36 Toàn quốc",
        en: "Top 9 Central Region · Top 36 Nationwide",
      },
      role: {
        vi: "Phần cứng & Lập trình nhúng (CrySense Team)",
        en: "Hardware & Embedded Programming (CrySense Team)",
      },
      description: {
        vi: "Cùng CrySense Team lọt Top 9 đội thi Khu vực Miền Trung (Top 36 đội thi xuất sắc nhất toàn quốc) tại Cuộc thi Thiết kế Điện tử Việt Nam (VEDC 2026) và tranh tài tại Vòng Bán kết Khu vực Miền Trung tổ chức tại Trường ĐH CNTT & Truyền thông Việt – Hàn (VKU), Đà Nẵng.\n\n• Đơn vị tổ chức: Hội Vô tuyến – Điện tử Việt Nam (REV) & Trường Đại học CNTT và Truyền thông Việt – Hàn (VKU).\n• Đơn vị bảo trợ chuyên môn: Bộ Khoa học và Công nghệ, Bộ Nông nghiệp và Môi trường, Trung tâm Đổi mới sáng tạo Quốc gia (NIC).\n• Đơn vị phối hợp: Trường ĐH Khoa học Tự nhiên – ĐHQG TP.HCM (HCMUS) & Học viện Kỹ thuật Quân sự.\n• Nhiệm vụ cá nhân: Trực tiếp đảm nhiệm phần cứng và lập trình nhúng (Arduino IDE) cho thiết bị BabyCry / CrySense.",
        en: "Ranked among the Top 9 teams in the Central Region (Top 36 Outstanding Teams nationwide) with CrySense Team in the Vietnam Electronics Design Competition (VEDC 2026), competing at the Central Region Semifinals hosted at Vietnam–Korea University of Information and Communication Technology (VKU), Da Nang.\n\n• Organizers: Radio & Electronics Association of Vietnam (REV) and VKU.\n• Professional Patrons: Ministry of Science and Technology, Ministry of Agriculture and Environment, National Innovation Center (NIC).\n• Co-organizers: VNU-HCM University of Science (HCMUS) & Le Quy Don Technical University.\n• Personal Role: Responsible for hardware implementation and embedded programming (Arduino IDE) for the BabyCry / CrySense device.",
      },
      image: "/competitions/vedc-2026/team-certificate.jpg",
      images: [
        "/competitions/vedc-2026/team-certificate.jpg",
        "/competitions/vedc-2026/_MG_7465.jpg",
        "/competitions/vedc-2026/stage-award.jpg",
        "/competitions/vedc-2026/group.jpg",
      ],
      tags: ["VEDC 2026", "Top 9 Miền Trung", "Top 36", "CrySense Team", "Arduino IDE"],
    },
    {
      id: "wfk-2026-ict-volunteers",
      title: {
        vi: "Chương trình Tình nguyện viên CNTT WFK 2026 (World Friends Korea)",
        en: "2026 World Friends Korea (WFK) IT Volunteers Program",
      },
      organizer: {
        vi: "Trường ĐH Đông Á · ĐH Quốc gia Jeju (Hàn Quốc) · NIA · KOICA",
        en: "Dong A University · Jeju National University (Korea) · NIA · KOICA",
      },
      date: "05/08 – 19/08/2026",
      award: {
        vi: "Giao lưu CNTT Việt – Hàn",
        en: "Vietnam–Korea ICT Exchange",
      },
      role: {
        vi: "Sinh viên tham gia (Đại học Đông Á)",
        en: "Student Participant (Dong A University)",
      },
      description: {
        vi: "Tham gia Chương trình Tình nguyện viên Công nghệ thông tin WFK 2026 (World Friends Korea IT Volunteers) tổ chức tại Trường Đại học Đông Á, Đà Nẵng.\n\n• Đơn vị phối hợp: Trường Đại học Đông Á, Đại học Quốc gia Jeju (Jeju National University – Hàn Quốc), Tổ chức Thông tin Xã hội Quốc gia Hàn Quốc (NIA) và KOICA.\n• Nội dung chuyên môn: Giao lưu học thuật và thực hành dự án nhóm cùng đoàn giảng viên & sinh viên Hàn Quốc về Trí tuệ nhân tạo tạo sinh (Generative AI), Prompt Engineering và phát triển sản phẩm công nghệ số.",
        en: "Participated in the 2026 World Friends Korea (WFK) IT Volunteers Program hosted at Dong A University, Da Nang.\n\n• Collaborating Organizations: Dong A University, Jeju National University (South Korea), National Information Society Agency (NIA), and KOICA.\n• Activities: Collaborated on hands-on team projects and academic workshops with Korean professors and student volunteers covering Generative AI, Prompt Engineering, and digital product development.",
      },
      image: "/competitions/wfk-2026/opening.jpg",
      images: ["/competitions/wfk-2026/opening.jpg"],
      tags: ["WFK 2026", "Jeju National Univ.", "NIA", "Generative AI"],
    },
  ] as Competition[],
};
