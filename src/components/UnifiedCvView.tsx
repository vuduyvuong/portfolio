"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintCvButton } from "@/components/PrintCvButton";
import { useLanguage } from "@/components/LanguageProvider";

function BulletLine({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2 pl-2 text-[12px] leading-[1.52] text-zinc-600 print:text-[10.4px] print:leading-[1.4]">
      <span className="shrink-0 select-none text-zinc-500" aria-hidden="true">
        ○
      </span>
      <span>{children}</span>
    </p>
  );
}

export function UnifiedCvView() {
  const { locale, setLocale, t } = useLanguage();
  const { personal, projects, competitions, education, activities } = portfolioData;
  const isVi = locale === "vi";

  const portfolioHref = personal.portfolioUrl || "https://portfolio-vuduyvuong.vercel.app";
  const portfolioLabel = portfolioHref.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const standaloneProjects = projects.filter((p) => p.id !== "babycry-vedc-2026");

  return (
    <div className="min-h-screen bg-zinc-100 py-8 px-4 print:min-h-0 print:bg-white print:p-0 dark:bg-zinc-950">
      {/* Top Action Bar (hidden when printing) */}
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

      {/* Balanced Full 1-Page A4 Editorial Sheet */}
      <main className="mx-auto max-w-[820px] bg-white px-10 py-10 text-zinc-900 shadow-sm sm:px-14 sm:py-12 print:mx-0 print:flex print:h-[296mm] print:w-[210mm] print:max-w-none print:flex-col print:justify-between print:overflow-hidden print:px-[14mm] print:py-[11mm] print:shadow-none">
        {/* Header */}
        <header>
          <h1
            className="text-3xl font-bold uppercase tracking-[0.04em] text-zinc-950 sm:text-[36px] sm:leading-tight print:text-[30px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            VU DUY VUONG
          </h1>
          <p className="mt-1.5 text-sm font-medium uppercase tracking-[0.18em] text-zinc-800 print:mt-1 print:text-[12.5px]">
            {isVi
              ? "THỰC TẬP SINH CÔNG NGHỆ THÔNG TIN"
              : "INFORMATION TECHNOLOGY INTERN"}
          </p>
        </header>

        {/* TÓM TẮT CHUYÊN MÔN */}
        <section className="mt-6 print:mt-0">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11.5px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "TÓM TẮT CHUYÊN MÔN" : "PROFESSIONAL SUMMARY"}
          </h2>
          <p className="mt-2 text-[12px] leading-[1.6] text-zinc-600 print:mt-1 print:text-[10.5px] print:leading-[1.45]">
            {isVi
              ? "Sinh viên Khoa Công nghệ Thông tin – Trường Đại học Đông Á (2023–2027), học lực Khá và đạt danh hiệu Sinh viên Giỏi năm 2026 với nền tảng thực hành về cả phần cứng, thiết bị nhúng lẫn phần mềm hệ thống. Định hướng phát triển chuyên sâu trong lĩnh vực IT Support (vận hành, hỗ trợ hệ thống) và an toàn thông tin; mong muốn có cơ hội được thực tập toàn thời gian (từ 03 tháng trở lên), làm việc và gắn bó phát triển lâu dài tại Mercure Danang French Village Bana Hills."
              : "Information Technology student at Dong A University (2023–2027), Good academic standing and 2026 Good Student Award recipient with hands-on experience across hardware, embedded devices, and software systems. Focused on building a long-term career in IT Support (system operations & user support) and information security, eager for the opportunity to join Mercure Danang French Village Bana Hills for a 3+ month full-time internship and grow with the team."}
          </p>
        </section>

        {/* LIÊN HỆ */}
        <section className="mt-6 print:mt-0">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11.5px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "LIÊN HỆ" : "CONTACT"}
          </h2>
          <table className="mt-2 w-full table-fixed border-collapse text-[12px] leading-[1.6] text-zinc-600 print:mt-1 print:text-[10.5px] print:leading-[1.42]">
            <tbody>
              <tr>
                <td className="w-[46%] pr-4 align-top">
                  {isVi ? "Điện thoại: " : "Phone: "}
                  <a href={`tel:${personal.phone}`} className="whitespace-nowrap hover:text-zinc-950">
                    +84 337702409
                  </a>
                </td>
                <td className="w-[54%] align-top">
                  {isVi ? "Địa chỉ: " : "Address: "}
                  {isVi ? "37 Trương Quang Giao, TP. Đà Nẵng" : "37 Truong Quang Giao, Da Nang"}
                </td>
              </tr>
              <tr>
                <td className="pr-4 pt-0.5 align-top">
                  Email:{" "}
                  <a href={`mailto:${personal.email}`} className="whitespace-nowrap hover:text-zinc-950">
                    {personal.email}
                  </a>
                </td>
                <td className="pt-0.5 align-top">
                  Portfolio:{" "}
                  <a
                    href={portfolioHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap font-medium text-zinc-900 underline decoration-zinc-400 underline-offset-2"
                  >
                    {portfolioLabel}
                  </a>
                </td>
              </tr>
              <tr>
                <td colSpan={2} className="pt-0.5 align-top">
                  GitHub:{" "}
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap underline decoration-zinc-300 underline-offset-2 hover:text-zinc-950"
                  >
                    github.com/vuduyvuong
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* DỰ ÁN & CUỘC THI TIÊU BIỂU */}
        <section className="mt-6 print:mt-0">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11.5px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "DỰ ÁN & CUỘC THI TIÊU BIỂU" : "PROJECTS & COMPETITIONS"}
          </h2>

          <div className="mt-3 space-y-3.5 print:mt-1.5 print:space-y-2.5">
            {/* Projects synced from portfolioData */}
            {standaloneProjects.map((project) => (
              <div key={project.id} className="break-inside-avoid">
                <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                  {t(project.title)}
                  {project.period ? ` | ${project.period}` : ""}
                </h3>
                <p className="mt-0.5 text-[11.5px] text-zinc-700 print:text-[10.2px]">
                  {t(project.role)}
                  {project.demoUrl && (
                    <>
                      {" · "}
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2"
                      >
                        {project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                    </>
                  )}
                </p>
                <div className="mt-1 space-y-0.5 print:mt-0.5">
                  <BulletLine>{t(project.description)}</BulletLine>
                  <BulletLine>
                    <span className="font-medium text-zinc-700">Tech:</span>{" "}
                    {project.techStack.join(", ")}
                  </BulletLine>
                </div>
              </div>
            ))}

            {/* Competitions synced 100% from portfolioData.competitions */}
            {competitions.map((comp) => {
              const parts = t(comp.description).split("\n\n");
              const summaryLine = parts[0];
              const detailLines = (parts[1] ?? "")
                .split("\n")
                .map((l) => l.replace(/^•\s*/, "").trim())
                .filter(Boolean);
              const secondBullet = detailLines[detailLines.length - 1];

              return (
                <div key={comp.id} className="break-inside-avoid">
                  <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                    {t(comp.title)}
                    {comp.date ? ` | ${comp.date}` : ""}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-zinc-700 print:text-[10.2px]">
                    {comp.award ? `${t(comp.award)} · ` : ""}
                    {comp.role ? `${t(comp.role)} · ` : ""}
                    {t(comp.organizer)}
                  </p>
                  <div className="mt-1 space-y-0.5 print:mt-0.5">
                    <BulletLine>{summaryLine}</BulletLine>
                    {secondBullet && <BulletLine>{secondBullet}</BulletLine>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* HỌC VẤN & HOẠT ĐỘNG */}
        <section className="mt-6 break-inside-avoid print:mt-0">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11.5px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "HỌC VẤN & HOẠT ĐỘNG" : "EDUCATION & ACTIVITIES"}
          </h2>

          <table className="mt-2.5 w-full table-fixed border-collapse print:mt-1.5">
            <tbody>
              <tr>
                <td className="w-1/2 pr-6 align-top">
                  {education.map((edu, idx) => (
                    <div key={idx}>
                      <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                        {t(edu.organization)}
                        {edu.period ? ` | ${edu.period}` : ""}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] text-zinc-700 print:text-[10.2px]">
                        {t(edu.title)}
                      </p>
                      <div className="mt-1 space-y-0.5 print:mt-0.5">
                        <BulletLine>
                          {isVi ? "Học lực: Khá" : "Academic Standing: Good (Khá)"}
                        </BulletLine>
                        {edu.bullets &&
                          edu.bullets[locale].map((b, i) => (
                            <BulletLine key={i}>{b}</BulletLine>
                          ))}
                      </div>
                    </div>
                  ))}
                </td>

                <td className="w-1/2 pl-4 align-top">
                  {activities.map((act, idx) => (
                    <div key={idx}>
                      <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                        {t(act.title)}
                        {act.period ? ` | ${act.period}` : ""}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] text-zinc-700 print:text-[10.2px]">
                        {t(act.organization)}
                      </p>
                      <div className="mt-1 space-y-0.5 print:mt-0.5">
                        <BulletLine>
                          {isVi
                            ? "Tham gia sinh hoạt chuyên môn CNTT cùng thành viên CLB"
                            : "Active member in IT technical club activities"}
                        </BulletLine>
                        <BulletLine>
                          {isVi
                            ? "Sẵn sàng thực tập toàn thời gian từ 03 tháng trở lên"
                            : "Available for a full-time 3+ month internship"}
                        </BulletLine>
                      </div>
                    </div>
                  ))}
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* CHỨNG NHẬN & KỸ NĂNG */}
        <section className="mt-6 break-inside-avoid print:mt-0">
          <h2
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-zinc-950 print:text-[11.5px]"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {isVi ? "CHỨNG NHẬN & KỸ NĂNG" : "CERTIFICATIONS & SKILLS"}
          </h2>

          <table className="mt-2.5 w-full table-fixed border-collapse print:mt-1.5">
            <tbody>
              <tr>
                <td className="w-1/2 pr-6 pb-2.5 align-top print:pb-2">
                  <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                    {isVi
                      ? "Chứng nhận Top 36 Toàn quốc (VEDC) | 2026"
                      : "Top 36 Nationwide Certificate (VEDC) | 2026"}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-zinc-600 print:text-[10.2px]">
                    {isVi
                      ? "Hội Vô tuyến – Điện tử Việt Nam (REV) & VKU"
                      : "Radio & Electronics Association of Vietnam (REV) & VKU"}
                  </p>
                </td>
                <td className="w-1/2 pl-4 pb-2.5 align-top print:pb-2">
                  <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                    {isVi ? "Danh hiệu Sinh viên Giỏi | 2026" : "Good Student Award | 2026"}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-zinc-600 print:text-[10.2px]">
                    {isVi ? "Trường Đại học Đông Á" : "Dong A University"}
                  </p>
                </td>
              </tr>
              <tr>
                <td className="w-1/2 pr-6 align-top">
                  <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                    {isVi ? "Phần mềm, Web & Cơ sở dữ liệu" : "Software, Web & Databases"}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-zinc-600 print:text-[10.2px]">
                    Java · Spring Boot · NestJS · Next.js · TypeScript · PostgreSQL · MySQL · Redis · Prisma
                  </p>
                </td>
                <td className="w-1/2 pl-4 align-top">
                  <h3 className="text-[12.5px] font-bold text-zinc-900 print:text-[11.2px]">
                    {isVi ? "Công cụ, AI & Phần cứng nhúng" : "Tools, AI & Embedded Hardware"}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-zinc-600 print:text-[10.2px]">
                    Git · GitHub · GitLab · Postman · Vercel · Render · Gemini AI · MediaPipe · Arduino IDE
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
