"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintCvButton } from "@/components/PrintCvButton";
import { useLanguage } from "@/components/LanguageProvider";

export default function MercureItInternCvPage() {
  const { locale, setLocale } = useLanguage();
  const { personal } = portfolioData;
  const isVi = locale === "vi";
  const [liveOrigin, setLiveOrigin] = useState(personal.portfolioUrl);

  useEffect(() => {
    if (!personal.portfolioUrl && typeof window !== "undefined") {
      if (!window.location.hostname.includes("localhost")) {
        setLiveOrigin(window.location.origin);
      }
    }
  }, [personal.portfolioUrl]);

  const portfolioHref = liveOrigin || personal.github;
  const portfolioLabel = liveOrigin
    ? liveOrigin.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "github.com/vuduyvuong";

  return (
    <div className="min-h-screen bg-zinc-100 py-8 px-4 print:bg-white print:p-0 dark:bg-zinc-950">
      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Portfolio
          </Link>
          <span className="text-zinc-300 dark:text-zinc-700">|</span>
          <Link
            href="/cv"
            className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {isVi ? "CV Backend" : "Backend CV"}
          </Link>
          <span className="rounded-md bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
            {isVi ? "CV Thực tập sinh IT — Mercure" : "IT Intern CV — Mercure"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 font-mono text-[11px] dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setLocale("vi")}
              className={`rounded-md px-2 py-1 font-medium transition-colors ${
                isVi
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-md px-2 py-1 font-medium transition-colors ${
                !isVi
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400"
              }`}
            >
              EN
            </button>
          </div>

          <PrintCvButton />
        </div>
      </div>

      {/* Classic Minimalist Editorial A4 Sheet (matching reference design) */}
      <main className="mx-auto max-w-[820px] bg-white px-10 py-10 text-zinc-900 shadow-sm sm:px-14 sm:py-11 print:max-w-none print:px-5 print:py-3 print:shadow-none">
        {/* Header */}
        <header>
          <h1
            className="text-3xl font-bold uppercase tracking-[0.04em] text-zinc-950 sm:text-[36px] sm:leading-tight"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            VU DUY VUONG
          </h1>
          <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-zinc-800 sm:text-[14.5px]">
            {isVi
              ? "THỰC TẬP SINH CÔNG NGHỆ THÔNG TIN"
              : "INFORMATION TECHNOLOGY INTERN"}
          </p>
        </header>

        {/* TÓM TẮT CHUYÊN MÔN */}
        <section className="mt-6">
          <h2
            className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "TÓM TẮT CHUYÊN MÔN" : "PROFESSIONAL SUMMARY"}
          </h2>
          <p className="mt-1.5 text-[12px] leading-[1.6] text-zinc-600">
            {isVi
              ? "Sinh viên Khoa Công nghệ Thông tin – Trường Đại học Đông Á (2023–2027), đạt danh hiệu Sinh viên Giỏi năm 2026 với nền tảng thực hành về cả phần cứng/thiết bị nhúng lẫn phần mềm hệ thống. Định hướng phát triển chuyên sâu trong lĩnh vực IT Support (vận hành, hỗ trợ hệ thống) và An toàn thông tin; mong muốn có cơ hội được thực tập toàn thời gian (từ 03 tháng trở lên), làm việc và gắn bó phát triển lâu dài tại Mercure Danang French Village Bana Hills."
              : "Information Technology student at Dong A University (2023–2027), 2026 Good Student Award recipient with hands-on experience across hardware/embedded devices and software systems. Focused on building a long-term career in IT Support (system operations & user support) and Information Security, eager for the opportunity to join Mercure Danang French Village Bana Hills for a 3+ month full-time internship and grow with the team."}
          </p>
        </section>

        {/* LIÊN HỆ (2 columns with clickable Portfolio & GitHub links for PDF) */}
        <section className="mt-5">
          <h2
            className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "LIÊN HỆ" : "CONTACT"}
          </h2>
          <div className="mt-1.5 grid gap-x-8 gap-y-1 text-[12px] leading-relaxed text-zinc-600 sm:grid-cols-2">
            <p>
              {isVi ? "Điện thoại: " : "Phone: "}
              <a href={`tel:${personal.phone}`} className="hover:text-zinc-950">
                +84 337702409
              </a>
            </p>
            <p>
              {isVi ? "Địa chỉ: " : "Address: "}
              {isVi ? "37 Trương Quang Giao - TP. Đà Nẵng" : "37 Truong Quang Giao, Da Nang"}
            </p>
            <p>
              Email:{" "}
              <a href={`mailto:${personal.email}`} className="hover:text-zinc-950">
                {personal.email}
              </a>
            </p>
            <p>
              {isVi ? "Hồ sơ năng lực (Portfolio): " : "Portfolio: "}
              <a
                href={portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-900 underline decoration-zinc-400 underline-offset-2"
              >
                {portfolioLabel}
              </a>
            </p>
            <p className="sm:col-span-2">
              GitHub:{" "}
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-zinc-300 underline-offset-2 hover:text-zinc-950"
              >
                github.com/vuduyvuong
              </a>
            </p>
          </div>
        </section>

        {/* DỰ ÁN & CUỘC THI TIÊU BIỂU */}
        <section className="mt-5">
          <h2
            className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "DỰ ÁN & CUỘC THI TIÊU BIỂU" : "PROJECTS & COMPETITIONS"}
          </h2>

          <div className="mt-2.5 space-y-3.5">
            {/* Item 1: Ellearn IELTS */}
            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                Full-stack Developer (Solo Project) — Ellearn IELTS | 2026
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-700">
                {isVi ? "Sản phẩm Production · " : "Live Production Platform · "}
                <a
                  href="https://ellearn-ielts.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2"
                >
                  ellearn-ielts.vercel.app
                </a>
              </p>
              <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                <li>
                  {isVi
                    ? "Tự thiết kế và vận hành trọn vẹn Frontend (27 routes — Next.js 16, React 19, TypeScript, Tailwind CSS 4, NextAuth.js, PWA) và Backend REST API (17 modules — NestJS 11, Prisma ORM, Passport JWT, Redis)."
                    : "End-to-end architecture across 27 Frontend routes (Next.js 16, React 19, TypeScript, Tailwind CSS 4, NextAuth.js, PWA) and 17 Backend REST API modules (NestJS 11, Prisma ORM, Passport JWT, Redis)."}
                </li>
                <li>
                  {isVi
                    ? "Thiết kế PostgreSQL (Neon, pg_trgm GIN index), tích hợp Google Gemini AI (RAG Tutor, Vision OCR dịch ảnh qua camera), Resend, VietQR EMVCo và triển khai Production trên Vercel & Render."
                    : "Engineered PostgreSQL (Neon, pg_trgm GIN index), integrated Google Gemini AI (RAG Tutor, camera Vision OCR), Resend, VietQR EMVCo, deployed on Vercel & Render."}
                </li>
              </ul>
            </div>

            {/* Item 2: CutLab Studio */}
            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                Frontend &amp; Computer Vision Developer — CutLab Studio | 2026
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-700">
                {isVi ? "Ứng dụng Photobooth AI 100% Client-side · " : "100% Client-side AI Photobooth · "}
                <a
                  href="https://cutlab-studio.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2"
                >
                  cutlab-studio.vercel.app
                </a>
              </p>
              <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                <li>
                  {isVi
                    ? "Nhận diện 21 điểm khớp bàn tay thời gian thực bằng MediaPipe Hands (WASM/WebGL) trên WebRTC, phân loại cử chỉ hình học kèm bộ lọc chống nhiễu và xử lý ghép ảnh HD cấp độ pixel bằng Canvas 2D."
                    : "Real-time 21-point hand landmark detection via MediaPipe Hands (WASM/WebGL) over WebRTC, geometric gesture state machine, and pixel-level HD Canvas 2D compositing."}
                </li>
              </ul>
            </div>

            {/* Item 3: VEDC 2026 */}
            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi
                  ? "Phụ trách Phần cứng & Lập trình nhúng — Dự án BabyCry | 10/2026"
                  : "Hardware & Embedded Lead — BabyCry Project | 10/2026"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-700">
                {isVi
                  ? "Cuộc thi Thiết kế Điện tử Việt Nam (VEDC 2026) — CrySense Team (Top 9 Miền Trung · Top 36 Toàn quốc)"
                  : "Vietnam Electronics Design Competition (VEDC 2026) — CrySense Team (Top 9 Central · Top 36 Nationwide)"}
              </p>
              <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                <li>
                  {isVi
                    ? "Trực tiếp thiết lập phần cứng, kiểm tra tính ổn định thiết bị, lập trình nhúng (Arduino IDE) và vận hành demo tại Vòng Bán kết Miền Trung do REV & Trường ĐH Việt – Hàn (VKU) tổ chức."
                    : "Handled hardware assembly, device diagnostics, embedded firmware (Arduino IDE), and live demo at the Central Region Semifinals organized by REV & VKU."}
                </li>
              </ul>
            </div>

            {/* Item 4: WFK 2026 */}
            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi
                  ? "Chương trình Tình nguyện viên CNTT WFK 2026 (World Friends Korea) | 08/2026"
                  : "2026 World Friends Korea (WFK) IT Volunteers Program | 08/2026"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-700">
                {isVi
                  ? "Trường Đại học Đông Á · Đại học Quốc gia Jeju (Hàn Quốc) · NIA · KOICA"
                  : "Dong A University · Jeju National University (South Korea) · NIA · KOICA"}
              </p>
              <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                <li>
                  {isVi
                    ? "Giao lưu học thuật và làm việc nhóm quốc tế cùng giảng viên, sinh viên ĐH Quốc gia Jeju về Generative AI, Prompt Engineering và sản phẩm công nghệ số."
                    : "Collaborated on international team projects and workshops with professors and students from Jeju National University on Generative AI and digital products."}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* HỌC VẤN & HOẠT ĐỘNG (2 columns matching template) */}
        <section className="mt-5">
          <h2
            className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "HỌC VẤN & HOẠT ĐỘNG" : "EDUCATION & ACTIVITIES"}
          </h2>

          <div className="mt-2.5 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi ? "Trường Đại học Đông Á | 2023–2027" : "Dong A University | 2023–2027"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-700">
                {isVi ? "Khoa Công nghệ Thông tin" : "Faculty of Information Technology"}
              </p>
              <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                <li>{isVi ? "Điểm trung bình (GPA): 2.68 / 4.0" : "GPA: 2.68 / 4.0"}</li>
                <li>{isVi ? "Danh hiệu Sinh viên Giỏi năm 2026" : "Good Student Award (2026)"}</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi ? "CLB Technology | 2026–Nay" : "Technology Club | 2026–Present"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-700">
                {isVi ? "Thành viên — Trường Đại học Đông Á" : "Member — Dong A University"}
              </p>
              <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                <li>
                  {isVi
                    ? "Tham gia sinh hoạt chuyên môn CNTT cùng thành viên CLB"
                    : "Active member in IT technical club activities"}
                </li>
                <li>
                  {isVi
                    ? "Sẵn sàng thực tập toàn thời gian từ 03 tháng trở lên"
                    : "Available for a full-time 3+ month internship"}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CHỨNG NHẬN & KỸ NĂNG (2x2 grid matching template) */}
        <section className="mt-5">
          <h2
            className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "CHỨNG NHẬN & KỸ NĂNG" : "CERTIFICATIONS & SKILLS"}
          </h2>

          <div className="mt-2.5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi
                  ? "Chứng nhận Top 36 Toàn quốc (VEDC) | 2026"
                  : "Top 36 Nationwide Certificate (VEDC) | 2026"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-600">
                {isVi
                  ? "Hội Vô tuyến – Điện tử Việt Nam (REV) & VKU"
                  : "Radio & Electronics Association of Vietnam (REV) & VKU"}
              </p>
            </div>

            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi ? "Danh hiệu Sinh viên Giỏi | 2026" : "Good Student Award | 2026"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-600">
                {isVi ? "Trường Đại học Đông Á" : "Dong A University"}
              </p>
            </div>

            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi ? "Phần mềm, Web & Cơ sở dữ liệu" : "Software, Web & Databases"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-600">
                Java · Spring Boot · NestJS · Next.js · TypeScript · PostgreSQL · MySQL · Redis · Prisma
              </p>
            </div>

            <div>
              <h3 className="text-[12.5px] font-bold text-zinc-900">
                {isVi ? "Công cụ, AI & Phần cứng nhúng" : "Tools, AI & Embedded Hardware"}
              </h3>
              <p className="mt-0.5 text-[11.5px] text-zinc-600">
                Git · GitHub · GitLab · Postman · Vercel · Render · Gemini AI · MediaPipe · Arduino IDE
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
