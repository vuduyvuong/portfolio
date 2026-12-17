"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintCvButton } from "@/components/PrintCvButton";
import { useLanguage } from "@/components/LanguageProvider";

export function UnifiedCvView() {
  const { locale, setLocale, t } = useLanguage();
  const { personal, projects, competitions, education, activities } = portfolioData;
  const isVi = locale === "vi";

  const portfolioHref = personal.portfolioUrl || "https://portfolio-vuduyvuong.vercel.app";
  const portfolioLabel = portfolioHref.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const standaloneProjects = projects.filter((p) => p.id !== "babycry-vedc-2026");

  return (
    <div className="min-h-screen bg-zinc-100 py-8 px-4 print:min-h-0 print:bg-white print:p-0 dark:bg-zinc-950">
      {/* Top Action Bar (hidden when printing; không hiện nút CV Backend) */}
      <div className="no-print mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          {isVi ? "Quay lại Portfolio" : "Back to Portfolio"}
        </Link>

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

      {/* Exact 1-Page A4 Classic Minimalist Editorial Sheet */}
      <main className="mx-auto max-w-[820px] bg-white px-10 py-9 text-zinc-900 shadow-sm sm:px-14 sm:py-10 print:mx-0 print:w-[210mm] print:max-w-none print:px-[14mm] print:py-[11mm] print:shadow-none">
        {/* Header */}
        <header>
          <h1
            className="text-3xl font-bold uppercase tracking-[0.04em] text-zinc-950 sm:text-[34px] sm:leading-tight print:text-[28px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            VU DUY VUONG
          </h1>
          <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-zinc-800 print:text-[12.5px]">
            {isVi
              ? "THỰC TẬP SINH CÔNG NGHỆ THÔNG TIN"
              : "INFORMATION TECHNOLOGY INTERN"}
          </p>
        </header>

        {/* TÓM TẮT CHUYÊN MÔN */}
        <section className="mt-5 print:mt-3.5">
          <h2
            className="text-[12px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "TÓM TẮT CHUYÊN MÔN" : "PROFESSIONAL SUMMARY"}
          </h2>
          <p className="mt-1.5 text-[11.5px] leading-[1.55] text-zinc-600 print:mt-1 print:text-[10.5px] print:leading-[1.45]">
            {isVi
              ? "Sinh viên Khoa Công nghệ Thông tin – Trường Đại học Đông Á (2023–2027), học lực Khá và đạt danh hiệu Sinh viên Giỏi năm 2026 với nền tảng thực hành về cả phần cứng/thiết bị nhúng lẫn phần mềm hệ thống. Định hướng phát triển chuyên sâu trong lĩnh vực IT Support (vận hành, hỗ trợ hệ thống) và An toàn thông tin; mong muốn có cơ hội được thực tập toàn thời gian (từ 03 tháng trở lên), làm việc và gắn bó phát triển lâu dài tại Mercure Danang French Village Bana Hills."
              : "Information Technology student at Dong A University (2023–2027), Good academic standing and 2026 Good Student Award recipient with hands-on experience across hardware/embedded devices and software systems. Focused on building a long-term career in IT Support (system operations & user support) and Information Security, eager for the opportunity to join Mercure Danang French Village Bana Hills for a 3+ month full-time internship and grow with the team."}
          </p>
        </section>

        {/* LIÊN HỆ */}
        <section className="mt-4 print:mt-3">
          <h2
            className="text-[12px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "LIÊN HỆ" : "CONTACT"}
          </h2>
          <div className="mt-1.5 grid gap-x-6 gap-y-0.5 text-[11.5px] leading-relaxed text-zinc-600 sm:grid-cols-2 print:mt-1 print:grid-cols-2 print:text-[10.5px] print:leading-[1.4]">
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
              {isVi ? "Portfolio: " : "Portfolio: "}
              <a
                href={portfolioHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-900 underline decoration-zinc-400 underline-offset-2"
              >
                {portfolioLabel}
              </a>
            </p>
            <p className="sm:col-span-2 print:col-span-2">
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
        <section className="mt-4 print:mt-3">
          <h2
            className="text-[12px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "DỰ ÁN & CUỘC THI TIÊU BIỂU" : "PROJECTS & COMPETITIONS"}
          </h2>

          <div className="mt-2 space-y-2.5 print:mt-1.5 print:space-y-2">
            {/* Projects synced from portfolioData */}
            {standaloneProjects.map((project) => (
              <div key={project.id} className="break-inside-avoid">
                <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                  {t(project.title)}
                  {project.period ? ` | ${project.period}` : ""}
                </h3>
                <p className="text-[11px] text-zinc-700 print:text-[10px]">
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
                <ul className="mt-1 list-[circle] space-y-0.5 pl-5 text-[11.5px] leading-[1.45] text-zinc-600 print:mt-0.5 print:text-[10px] print:leading-[1.35]">
                  <li>{t(project.description)}</li>
                  <li>
                    <span className="font-medium text-zinc-700">Tech:</span>{" "}
                    {project.techStack.join(", ")}
                  </li>
                </ul>
              </div>
            ))}

            {/* Competitions synced 100% from portfolioData.competitions */}
            {competitions.map((comp) => {
              const summaryLine = t(comp.description).split("\n\n")[0];
              return (
                <div key={comp.id} className="break-inside-avoid">
                  <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                    {t(comp.title)}
                    {comp.date ? ` | ${comp.date}` : ""}
                  </h3>
                  <p className="text-[11px] text-zinc-700 print:text-[10px]">
                    {comp.award ? `${t(comp.award)} · ` : ""}
                    {comp.role ? `${t(comp.role)} · ` : ""}
                    {t(comp.organizer)}
                  </p>
                  <ul className="mt-1 list-[circle] space-y-0.5 pl-5 text-[11.5px] leading-[1.45] text-zinc-600 print:mt-0.5 print:text-[10px] print:leading-[1.35]">
                    <li>{summaryLine}</li>
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* HỌC VẤN & HOẠT ĐỘNG */}
        <section className="mt-4 break-inside-avoid print:mt-3">
          <h2
            className="text-[12px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "HỌC VẤN & HOẠT ĐỘNG" : "EDUCATION & ACTIVITIES"}
          </h2>

          <div className="mt-2 grid gap-6 sm:grid-cols-2 print:mt-1.5 print:grid-cols-2 print:gap-5">
            {education.map((edu, idx) => (
              <div key={idx}>
                <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                  {t(edu.organization)}
                  {edu.period ? ` | ${edu.period}` : ""}
                </h3>
                <p className="text-[11px] text-zinc-700 print:text-[10px]">{t(edu.title)}</p>
                <ul className="mt-1 list-[circle] space-y-0.5 pl-5 text-[11.5px] leading-[1.45] text-zinc-600 print:mt-0.5 print:text-[10px] print:leading-[1.35]">
                  <li>{isVi ? "Học lực: Khá" : "Academic Standing: Good (Khá)"}</li>
                  {edu.bullets &&
                    edu.bullets[locale].map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}

            {activities.map((act, idx) => (
              <div key={idx}>
                <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                  {t(act.title)}
                  {act.period ? ` | ${act.period}` : ""}
                </h3>
                <p className="text-[11px] text-zinc-700 print:text-[10px]">
                  {t(act.organization)}
                </p>
                <ul className="mt-1 list-[circle] space-y-0.5 pl-5 text-[11.5px] leading-[1.45] text-zinc-600 print:mt-0.5 print:text-[10px] print:leading-[1.35]">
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
        <section className="mt-4 break-inside-avoid print:mt-3">
          <h2
            className="text-[12px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "CHỨNG NHẬN & KỸ NĂNG" : "CERTIFICATIONS & SKILLS"}
          </h2>

          <div className="mt-2 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 print:mt-1.5 print:grid-cols-2 print:gap-y-2">
            <div>
              <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                {isVi
                  ? "Chứng nhận Top 36 Toàn quốc (VEDC) | 2026"
                  : "Top 36 Nationwide Certificate (VEDC) | 2026"}
              </h3>
              <p className="text-[11px] text-zinc-600 print:text-[10px]">
                {isVi
                  ? "Hội Vô tuyến – Điện tử Việt Nam (REV) & VKU"
                  : "Radio & Electronics Association of Vietnam (REV) & VKU"}
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                {isVi ? "Danh hiệu Sinh viên Giỏi | 2026" : "Good Student Award | 2026"}
              </h3>
              <p className="text-[11px] text-zinc-600 print:text-[10px]">
                {isVi ? "Trường Đại học Đông Á" : "Dong A University"}
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                {isVi ? "Phần mềm, Web & Cơ sở dữ liệu" : "Software, Web & Databases"}
              </h3>
              <p className="text-[11px] text-zinc-600 print:text-[10px]">
                Java · Spring Boot · NestJS · Next.js · TypeScript · PostgreSQL · MySQL · Redis · Prisma
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-zinc-900 print:text-[11px]">
                {isVi ? "Công cụ, AI & Phần cứng nhúng" : "Tools, AI & Embedded Hardware"}
              </h3>
              <p className="text-[11px] text-zinc-600 print:text-[10px]">
                Git · GitHub · GitLab · Postman · Vercel · Render · Gemini AI · MediaPipe · Arduino IDE
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
