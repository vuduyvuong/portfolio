"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Globe, Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintCvButton } from "@/components/PrintCvButton";
import { Avatar } from "@/components/Avatar";
import { useLanguage } from "@/components/LanguageProvider";
import { GithubIcon } from "@/components/SocialIcons";

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3">
      <h2 className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-800">
        {title}
      </h2>
      <div className="h-px flex-1 bg-zinc-200" />
    </div>
  );
}

export default function CvPage() {
  const { locale, setLocale, t } = useLanguage();
  const { personal, skills, projects, education, activities, competitions } = portfolioData;
  const isVi = locale === "vi";
  const [liveOrigin, setLiveOrigin] = useState(personal.portfolioUrl);

  useEffect(() => {
    if (!personal.portfolioUrl && typeof window !== "undefined") {
      if (!window.location.hostname.includes("localhost")) {
        setLiveOrigin(window.location.origin);
      }
    }
  }, [personal.portfolioUrl]);

  const portfolioHref = liveOrigin || "/";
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
            {isVi ? "Quay lại Portfolio" : "Back to Portfolio"}
          </Link>
          <span className="text-zinc-300 dark:text-zinc-700">|</span>
          <span className="rounded-md bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
            {isVi ? "CV Backend" : "Backend CV"}
          </span>
          <Link
            href="/cv/mercure-it-intern"
            className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {isVi ? "CV Thực tập sinh IT (Mercure)" : "IT Intern CV (Mercure)"}
          </Link>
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

      {/* A4 Sheet */}
      <main className="mx-auto max-w-[820px] overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-md print:max-w-none print:rounded-none print:border-0 print:shadow-none">
        {/* Top Executive Accent Bar */}
        <div className="h-1.5 w-full bg-slate-900" />

        <div className="p-8 sm:p-11 print:p-5">
          {/* 2-Column Header */}
          <header className="flex flex-col justify-between gap-5 border-b border-zinc-200 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <Avatar
                src={personal.avatar}
                alt={personal.name}
                initials={personal.initials}
                size="md"
              />
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  {isVi ? personal.name : "Vu Duy Vuong"}
                </h1>
                <p className="mt-0.5 text-sm font-semibold text-slate-700">
                  {t(personal.role)}
                </p>
              </div>
            </div>

            <div className="grid gap-1 text-xs text-zinc-600 sm:text-right">
              <a
                href={`tel:${personal.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-slate-950 sm:justify-end"
              >
                <Phone className="h-3.5 w-3.5 text-slate-500" />
                {personal.phone}
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1.5 hover:text-slate-950 sm:justify-end"
              >
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                {personal.email}
              </a>
              <span className="inline-flex items-center gap-1.5 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 text-slate-500" />
                {t(personal.location)}
              </span>
              {liveOrigin && (
                <a
                  href={portfolioHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-slate-900 sm:justify-end"
                >
                  <Globe className="h-3.5 w-3.5 text-slate-500" />
                  Portfolio: {portfolioLabel}
                </a>
              )}
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 sm:justify-end"
              >
                <GithubIcon className="h-3.5 w-3.5 text-slate-500" />
                {personal.github.replace("https://", "")}
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-5">
            <SectionTitle title={isVi ? "Giới thiệu" : "Summary"} />
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-700">
              {t(personal.bio)}
            </p>
          </section>

          {/* Skills */}
          <section className="mt-5">
            <SectionTitle title={isVi ? "Kỹ năng kỹ thuật" : "Technical Skills"} />
            <div className="mt-2.5 grid gap-1.5 text-xs">
              {skills.map((group, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                  <span className="min-w-[165px] font-semibold text-slate-900">
                    {t(group.category)}:
                  </span>
                  <span className="text-zinc-700">{group.items.join(" · ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Projects */}
          {projects.length > 0 && (
            <section className="mt-5">
              <SectionTitle title={isVi ? "Dự án tiêu biểu" : "Projects"} />
              <div className="mt-3 space-y-3.5">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-950">
                        {t(project.title)}
                      </h3>
                      {project.period && (
                        <span className="font-mono text-[11px] text-zinc-500">
                          {project.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      <span className="font-medium text-slate-800">{t(project.role)}</span> ·{" "}
                      <span className="font-mono text-[11px]">{project.techStack.join(", ")}</span>
                      {project.demoUrl && (
                        <>
                          {" · "}
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[11px] font-medium text-slate-900 underline decoration-zinc-300 underline-offset-2"
                          >
                            {project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                          </a>
                        </>
                      )}
                    </p>
                    {project.highlights && project.highlights[locale].length > 0 ? (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-zinc-600">
                        {project.highlights[locale].map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                        {t(project.description)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          <section className="mt-5">
            <SectionTitle title={isVi ? "Học vấn" : "Education"} />
            <div className="mt-3 space-y-3">
              {education.map((edu, idx) => (
                <div key={idx}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-950">
                      {t(edu.organization)}
                    </h3>
                    {edu.period && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        {edu.period}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-zinc-700">
                    {t(edu.title)}
                    {edu.summary ? ` · ${t(edu.summary)}` : ""}
                  </p>
                  {edu.bullets && edu.bullets[locale].length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-zinc-600">
                      {edu.bullets[locale].map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Club Activities & Competitions */}
          <section className="mt-5">
            <SectionTitle title={isVi ? "Hoạt động & Cuộc thi" : "Activities & Competitions"} />
            <div className="mt-3 space-y-2.5">
              {competitions.map((comp) => (
                <div key={comp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-950">
                      {t(comp.title)}
                    </h3>
                    {comp.date && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        {comp.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-700">
                    {comp.award && (
                      <span className="font-semibold text-slate-900">{t(comp.award)}</span>
                    )}
                    {comp.award && comp.role ? " · " : ""}
                    {comp.role ? t(comp.role) : ""}
                    {" · "}
                    <span className="text-zinc-500">{t(comp.organizer)}</span>
                  </p>
                </div>
              ))}

              {activities.map((act, idx) => (
                <div key={idx} className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs text-zinc-700">
                    <strong className="font-semibold text-slate-950">{t(act.title)}</strong> —{" "}
                    {t(act.organization)}
                  </p>
                  {act.period && (
                    <span className="font-mono text-[11px] text-zinc-500">
                      {act.period}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
