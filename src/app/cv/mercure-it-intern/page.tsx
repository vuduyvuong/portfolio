"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintCvButton } from "@/components/PrintCvButton";
import { useLanguage } from "@/components/LanguageProvider";

export default function MercureItInternCvPage() {
  const { locale, setLocale } = useLanguage();
  const { personal } = portfolioData;
  const isVi = locale === "vi";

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
      <main className="mx-auto max-w-[820px] bg-white px-10 py-11 text-zinc-900 shadow-sm sm:px-14 sm:py-12 print:max-w-none print:px-6 print:py-4 print:shadow-none">
        {/* Header */}
        <header>
          <h1
            className="text-3xl font-bold uppercase tracking-[0.04em] text-zinc-950 sm:text-[38px] sm:leading-tight"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            VU DUY VUONG
          </h1>
          <p className="mt-1.5 text-sm font-medium uppercase tracking-[0.18em] text-zinc-800 sm:text-[15px]">
            {isVi
              ? "THỰC TẬP SINH CÔNG NGHỆ THÔNG TIN"
              : "INFORMATION TECHNOLOGY INTERN"}
          </p>
        </header>

        {/* TÓM TẮT CHUYÊN MÔN */}
        <section className="mt-7">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "TÓM TẮT CHUYÊN MÔN" : "PROFESSIONAL SUMMARY"}
          </h2>
          <p className="mt-2 text-[12.5px] leading-[1.65] text-zinc-600">
            {isVi
              ? "Sinh viên Khoa Công nghệ Thông tin – Trường Đại học Đông Á (2023–2027), đạt danh hiệu Sinh viên Giỏi năm 2026 với nền tảng thực hành về cả phần cứng/thiết bị nhúng lẫn phần mềm hệ thống. Định hướng phát triển chuyên sâu trong lĩnh vực IT Support (vận hành, hỗ trợ hệ thống) và An toàn thông tin; mong muốn có cơ hội được thực tập toàn thời gian (từ 03 tháng trở lên), làm việc và gắn bó phát triển lâu dài tại Mercure Danang French Village Bana Hills."
              : "Information Technology student at Dong A University (2023–2027), 2026 Good Student Award recipient with hands-on experience across hardware/embedded devices and software systems. Focused on building a long-term career in IT Support (system operations & user support) and Information Security, eager for the opportunity to join Mercure Danang French Village Bana Hills for a 3+ month full-time internship and grow with the team."}
          </p>
        </section>

        {/* LIÊN HỆ (2 columns) */}
        <section className="mt-6">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "LIÊN HỆ" : "CONTACT"}
          </h2>
          <div className="mt-2 grid gap-x-8 gap-y-1 text-[12.5px] leading-relaxed text-zinc-600 sm:grid-cols-2">
            <p>
              {isVi ? "Điện thoại: " : "Phone: "}
              +84 337702409
            </p>
            <p>
              {isVi ? "Địa chỉ: " : "Address: "}
              {isVi ? "37 Trương Quang Giao - TP. Đà Nẵng" : "37 Truong Quang Giao, Da Nang"}
            </p>
            <p>Email: {personal.email}</p>
            <p>
              {isVi ? "Hồ sơ năng lực: " : "Portfolio / GitHub: "}
              github.com/vuduyvuong
            </p>
          </div>
        </section>

        {/* DỰ ÁN & HOẠT ĐỘNG THỰC TIỄN */}
        <section className="mt-6">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "DỰ ÁN & CUỘC THI TIÊU BIỂU" : "PROJECTS & COMPETITIONS"}
          </h2>

          <div className="mt-3 space-y-4">
            {/* Item 1: Ellearn IELTS (Solo Full-stack Production Project) */}
            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi
                  ? "Full-stack Developer (Solo Project) — Ellearn IELTS | 2026"
                  : "Full-stack Developer (Solo Project) — Ellearn IELTS | 2026"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-700">
                {isVi
                  ? "Sản phẩm triển khai Production · ellearn-ielts.vercel.app"
                  : "Live Production Platform · ellearn-ielts.vercel.app"}
              </p>
              <ul className="mt-1.5 list-[circle] space-y-1 pl-6 text-[12.5px] leading-[1.55] text-zinc-600">
                <li>
                  {isVi
                    ? "Tự thiết kế kiến trúc và triển khai trọn vẹn Frontend (27 routes — Next.js 16, React 19, TypeScript, Tailwind CSS 4, TanStack Query, Zustand, NextAuth.js, PWA) và Backend REST API (17 modules — NestJS 11, Prisma ORM, Zod, Passport JWT, Redis)."
                    : "End-to-end architecture & implementation across 27 Frontend routes (Next.js 16, React 19, TypeScript, Tailwind CSS 4, TanStack Query, Zustand, NextAuth.js, PWA) and 17 Backend REST API modules (NestJS 11, Prisma ORM, Zod, Passport JWT, Redis)."}
                </li>
                <li>
                  {isVi
                    ? "Thiết kế PostgreSQL (Neon, pg_trgm GIN index), tích hợp Google Gemini AI (RAG AI Tutor, Vision OCR dịch ảnh qua camera, từ điển song ngữ), Resend, VietQR EMVCo và vận hành Production trên Vercel & Render (Singapore)."
                    : "Engineered PostgreSQL (Neon, pg_trgm GIN indexing), integrated Google Gemini API (RAG AI Tutor, camera Vision OCR, bilingual dictionary), Resend, VietQR EMVCo, and deployed to production on Vercel & Render (Singapore)."}
                </li>
              </ul>
            </div>

            {/* Item 2: VEDC 2026 */}
            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi
                  ? "Phụ trách Phần cứng & Lập trình nhúng — Dự án BabyCry | 10/2026"
                  : "Hardware & Embedded Lead — BabyCry Project | 10/2026"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-700">
                {isVi
                  ? "Cuộc thi Thiết kế Điện tử Việt Nam (VEDC 2026) — CrySense Team (Top 9 Miền Trung · Top 36 Toàn quốc)"
                  : "Vietnam Electronics Design Competition (VEDC 2026) — CrySense Team (Top 9 Central · Top 36 Nationwide)"}
              </p>
              <ul className="mt-1.5 list-[circle] space-y-1 pl-6 text-[12.5px] leading-[1.55] text-zinc-600">
                <li>
                  {isVi
                    ? "Trực tiếp thiết lập phần cứng, kiểm tra tính ổn định thiết bị và lập trình nhúng bằng Arduino IDE cho sản phẩm CrySense."
                    : "Directly handled hardware assembly, device stability testing, and embedded firmware programming (Arduino IDE) for CrySense."}
                </li>
                <li>
                  {isVi
                    ? "Thuyết trình và vận hành demo phần cứng trực tiếp tại Vòng Bán kết Khu vực Miền Trung do Hội Vô tuyến – Điện tử Việt Nam (REV) & Trường ĐH Việt – Hàn (VKU) tổ chức."
                    : "Presented and operated live hardware demos at the Central Region Semifinals organized by REV and VKU."}
                </li>
              </ul>
            </div>

            {/* Item 3: WFK 2026 */}
            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi
                  ? "Sinh viên tham gia Chương trình Tình nguyện viên CNTT WFK 2026 | 08/2026"
                  : "Participant — 2026 World Friends Korea (WFK) IT Volunteers | 08/2026"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-700">
                {isVi
                  ? "Trường Đại học Đông Á · Đại học Quốc gia Jeju (Hàn Quốc) · NIA · KOICA"
                  : "Dong A University · Jeju National University (South Korea) · NIA · KOICA"}
              </p>
              <ul className="mt-1.5 list-[circle] space-y-1 pl-6 text-[12.5px] leading-[1.55] text-zinc-600">
                <li>
                  {isVi
                    ? "Phối hợp làm việc nhóm và giao lưu học thuật trong môi trường quốc tế Việt – Hàn cùng giảng viên, sinh viên Đại học Quốc gia Jeju về Generative AI và sản phẩm công nghệ số."
                    : "Collaborated on international team projects and workshops with professors and students from Jeju National University on Generative AI and digital products."}
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* HỌC VẤN & HOẠT ĐỘNG (2 columns matching template) */}
        <section className="mt-6">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "HỌC VẤN & HOẠT ĐỘNG" : "EDUCATION & ACTIVITIES"}
          </h2>

          <div className="mt-3 grid gap-8 sm:grid-cols-2">
            {/* Left: University */}
            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi ? "Trường Đại học Đông Á | 2023–2027" : "Dong A University | 2023–2027"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-700">
                {isVi ? "Khoa Công nghệ Thông tin" : "Faculty of Information Technology"}
              </p>
              <ul className="mt-1.5 list-[circle] space-y-1 pl-6 text-[12.5px] leading-[1.55] text-zinc-600">
                <li>
                  {isVi ? "Điểm trung bình (GPA): 2.68 / 4.0" : "GPA: 2.68 / 4.0"}
                </li>
                <li>
                  {isVi ? "Danh hiệu Sinh viên Giỏi năm 2026" : "Good Student Award (2026)"}
                </li>
              </ul>
            </div>

            {/* Right: Club */}
            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi ? "CLB Technology | 2026–Nay" : "Technology Club | 2026–Present"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-700">
                {isVi ? "Thành viên — Trường Đại học Đông Á" : "Member — Dong A University"}
              </p>
              <ul className="mt-1.5 list-[circle] space-y-1 pl-6 text-[12.5px] leading-[1.55] text-zinc-600">
                <li>
                  {isVi
                    ? "Tham gia sinh hoạt chuyên môn công nghệ thông tin cùng thành viên CLB"
                    : "Active member participating in IT technical activities and club events"}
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
        <section className="mt-6">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "CHỨNG NHẬN & KỸ NĂNG" : "CERTIFICATIONS & SKILLS"}
          </h2>

          <div className="mt-3 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi
                  ? "Chứng nhận Top 36 Toàn quốc (VEDC) | 2026"
                  : "Top 36 Nationwide Certificate (VEDC) | 2026"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-600">
                {isVi
                  ? "Hội Vô tuyến – Điện tử Việt Nam (REV) & VKU"
                  : "Radio & Electronics Association of Vietnam (REV) & VKU"}
              </p>
            </div>

            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi ? "Danh hiệu Sinh viên Giỏi | 2026" : "Good Student Award | 2026"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-600">
                {isVi ? "Trường Đại học Đông Á" : "Dong A University"}
              </p>
            </div>

            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi ? "Phần mềm & Cơ sở dữ liệu" : "Software & Databases"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-600">
                Java · Spring Boot · NestJS · Next.js · TypeScript · PostgreSQL · MySQL · Redis · Prisma
              </p>
            </div>

            <div>
              <h3 className="text-[13px] font-bold text-zinc-900">
                {isVi ? "Công cụ, Deploy & Nhúng" : "Tools, Deploy & Embedded"}
              </h3>
              <p className="mt-0.5 text-[12px] text-zinc-600">
                Git · GitHub · GitLab · Postman · Vercel · Render · Gemini AI · Arduino IDE
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
