"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintCvButton } from "@/components/PrintCvButton";
import { useLanguage } from "@/components/LanguageProvider";

export default function MercureItInternCvPage() {
  const { locale, setLocale, t } = useLanguage();
  const { personal, projects, competitions, education, activities } = portfolioData;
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

  // Tránh lặp BabyCry vì đã hiển thị đầy đủ trong danh sách competitions đồng bộ với Portfolio
  const standaloneProjects = projects.filter((p) => p.id !== "babycry-vedc-2026");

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

      {/* Classic Minimalist Editorial A4 Sheet */}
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
              ? "Sinh viên Khoa Công nghệ Thông tin – Trường Đại học Đông Á (2023–2027), học lực Khá và đạt danh hiệu Sinh viên Giỏi năm 2026 với nền tảng thực hành về cả phần cứng/thiết bị nhúng lẫn phần mềm hệ thống. Định hướng phát triển chuyên sâu trong lĩnh vực IT Support (vận hành, hỗ trợ hệ thống) và An toàn thông tin; mong muốn có cơ hội được thực tập toàn thời gian (từ 03 tháng trở lên), làm việc và gắn bó phát triển lâu dài tại Mercure Danang French Village Bana Hills."
              : "Information Technology student at Dong A University (2023–2027), Good academic standing and 2026 Good Student Award recipient with hands-on experience across hardware/embedded devices and software systems. Focused on building a long-term career in IT Support (system operations & user support) and Information Security, eager for the opportunity to join Mercure Danang French Village Bana Hills for a 3+ month full-time internship and grow with the team."}
          </p>
        </section>

        {/* LIÊN HỆ */}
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

        {/* DỰ ÁN & CUỘC THI TIÊU BIỂU — ĐỒNG BỘ TRỰC TIẾP VỚI PORTFOLIO */}
        <section className="mt-5">
          <h2
            className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "DỰ ÁN & CUỘC THI TIÊU BIỂU" : "PROJECTS & COMPETITIONS"}
          </h2>

          <div className="mt-2.5 space-y-3.5">
            {/* Projects synced from portfolioData */}
            {standaloneProjects.map((project) => (
              <div key={project.id}>
                <h3 className="text-[12.5px] font-bold text-zinc-900">
                  {t(project.title)}
                  {project.period ? ` | ${project.period}` : ""}
                </h3>
                <p className="mt-0.5 text-[11.5px] text-zinc-700">
                  {t(project.role)}
                  {project.demoUrl && (
                    <>
                      {" · "}
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2"
                      >
                        {project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                    </>
                  )}
                </p>
                {project.highlights && project.highlights[locale].length > 0 ? (
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                    {project.highlights[locale].slice(0, 2).map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                    <li>{t(project.description)}</li>
                  </ul>
                )}
              </div>
            ))}

            {/* Competitions synced 100% from portfolioData.competitions */}
            {competitions.map((comp) => {
              const summaryLine = t(comp.description).split("\n\n")[0];
              return (
                <div key={comp.id}>
                  <h3 className="text-[12.5px] font-bold text-zinc-900">
                    {t(comp.title)}
                    {comp.date ? ` | ${comp.date}` : ""}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-zinc-700">
                    {comp.award ? `${t(comp.award)} · ` : ""}
                    {comp.role ? `${t(comp.role)} · ` : ""}
                    {t(comp.organizer)}
                  </p>
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                    <li>{summaryLine}</li>
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* HỌC VẤN & HOẠT ĐỘNG */}
        <section className="mt-5">
          <h2
            className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-zinc-950"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "HỌC VẤN & HOẠT ĐỘNG" : "EDUCATION & ACTIVITIES"}
          </h2>

          <div className="mt-2.5 grid gap-8 sm:grid-cols-2">
            {education.map((edu, idx) => (
              <div key={idx}>
                <h3 className="text-[12.5px] font-bold text-zinc-900">
                  {t(edu.organization)}
                  {edu.period ? ` | ${edu.period}` : ""}
                </h3>
                <p className="mt-0.5 text-[11.5px] text-zinc-700">{t(edu.title)}</p>
                <ul className="mt-1 list-[circle] space-y-0.5 pl-6 text-[12px] leading-[1.5] text-zinc-600">
                  <li>{isVi ? "Học lực: Khá" : "Academic Standing: Good (Khá)"}</li>
                  {edu.bullets &&
                    edu.bullets[locale].map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}

            {activities.map((act, idx) => (
              <div key={idx}>
                <h3 className="text-[12.5px] font-bold text-zinc-900">
                  {t(act.title)}
                  {act.period ? ` | ${act.period}` : ""}
                </h3>
                <p className="mt-0.5 text-[11.5px] text-zinc-700">
                  {t(act.organization)}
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
            ))}
          </div>
        </section>

        {/* CHỨNG NHẬN & KỸ NĂNG */}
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
