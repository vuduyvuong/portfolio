"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Code2,
  Database,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Server,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Avatar } from "@/components/Avatar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CompetitionsSection } from "@/components/CompetitionsSection";
import { ContactSection } from "@/components/ContactSection";
import { useLanguage } from "@/components/LanguageProvider";

const skillIcons = [Server, Database, Wrench, Code2];

export default function HomePage() {
  const { locale, t } = useLanguage();
  const { personal, quickStats, skills, education, activities } = portfolioData;
  const isVi = locale === "vi";

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Subtle top atmospheric grid + soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-dot-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/8 via-sky-500/8 to-emerald-500/8 blur-3xl dark:from-indigo-500/12 dark:via-sky-500/10 dark:to-emerald-500/10"
      />

      <Navbar />

      <main className="mx-auto max-w-5xl px-6">
        {/* ================= HERO ================= */}
        <section className="pt-16 pb-16 sm:pt-24 sm:pb-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
            <div className="relative w-fit">
              <Avatar
                src={personal.avatar}
                alt={personal.name}
                initials={personal.initials}
                size="lg"
              />
              <span
                title={t(personal.statusText)}
                className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FAFAFA] bg-emerald-500 dark:border-[#09090B]"
              >
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
            </div>

            <div>
              {/* Open to Work Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-medium text-emerald-800 shadow-[0_1px_2px_rgba(0,0,0,0.02)] dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {t(personal.statusText)}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                <span>{t(personal.role)}</span>
                <span className="text-zinc-300 dark:text-zinc-700">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {t(personal.location)}
                </span>
              </div>
            </div>
          </div>

          {/* Headline */}
          <h1 className="mt-8 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.12] dark:text-zinc-50">
            {isVi ? "Xin chào, mình là " : "Hi, I'm "}
            <span className="bg-gradient-to-r from-zinc-950 via-zinc-700 to-zinc-900 bg-clip-text text-transparent underline decoration-zinc-300 decoration-2 underline-offset-8 dark:from-white dark:via-zinc-300 dark:to-zinc-100 dark:decoration-zinc-700">
              {isVi ? personal.name : "Vu Duy Vuong"}
            </span>
            .
            <span className="mt-2.5 block text-2xl font-normal text-zinc-500 sm:text-3xl sm:leading-snug dark:text-zinc-400">
              {t(personal.headline)}
            </span>
          </h1>

          {/* Bio */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t(personal.bio)}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#du-an"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {isVi ? "Xem dự án tiêu biểu" : "View Projects"}
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              href="/cv"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-800 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
            >
              <FileText className="h-4 w-4" />
              {isVi ? "Xem & Tải CV" : "View & Print Resume"}
            </Link>

            <div className="ml-1 flex items-center gap-1.5">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              {personal.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              )}
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Stats Bento Strip */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickStats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-200/80 bg-white/85 px-4 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)] backdrop-blur-xs transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t(stat.label)}
                </p>
                <p className="mt-1.5 text-sm font-semibold tracking-tight text-zinc-900 sm:text-base dark:text-zinc-100">
                  {t(stat.value)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <ProjectsSection />

        {/* ================= SKILLS ================= */}
        <section
          id="ky-nang"
          className="scroll-mt-24 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {isVi ? "02 / Kỹ năng kỹ thuật" : "02 / Technical Skills"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {isVi ? "Công nghệ & Công cụ sử dụng" : "Tech Stack & Tools"}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {isVi
              ? "Tập trung vào hệ sinh thái Java / Spring Boot, cơ sở dữ liệu quan hệ SQL và các công cụ phát triển, phần cứng nhúng thực tế."
              : "Focused on Java / Spring Boot, relational SQL databases, modern developer workflows, and embedded tooling."}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {skills.map((group, idx) => {
              const Icon = skillIcons[idx % skillIcons.length];
              return (
                <div
                  key={idx}
                  className="group rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.04)] dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-colors group-hover:bg-zinc-900 group-hover:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-zinc-100 dark:group-hover:text-zinc-900">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {t(group.category)}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-zinc-200/80 bg-zinc-50/80 px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:border-zinc-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= EDUCATION & ACTIVITIES ================= */}
        <section
          id="hoc-van"
          className="scroll-mt-24 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {isVi ? "03 / Học vấn & Hoạt động" : "03 / Education & Activities"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {isVi ? "Nền tảng học thuật & CLB" : "Academic Background & Club"}
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Education */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                <GraduationCap className="h-4 w-4 text-zinc-500" />
                {isVi ? "Học vấn" : "Education"}
              </div>
              <div className="mt-4 flex-1 space-y-5">
                {education.map((item, idx) => (
                  <div
                    key={idx}
                    className="h-full rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] dark:border-zinc-800 dark:bg-zinc-900/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {item.period && (
                        <span className="rounded-md bg-zinc-100 px-2.5 py-0.5 font-mono text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                          {item.period}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/90 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
                        <Award className="h-3 w-3" />
                        {isVi ? "Sinh viên Giỏi 2026" : "Good Student 2026"}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {t(item.organization)}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {t(item.title)}
                      {item.location ? ` · ${t(item.location)}` : ""}
                    </p>

                    {item.summary && (
                      <p className="mt-3 inline-block rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200">
                        {t(item.summary)}
                      </p>
                    )}
                    {item.bullets && item.bullets[locale].length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.bullets[locale].map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Club & Activities */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                <Users className="h-4 w-4 text-zinc-500" />
                {isVi ? "Câu lạc bộ" : "Club"}
              </div>
              <div className="mt-4 flex-1 space-y-5">
                {activities.map((item, idx) => (
                  <div
                    key={idx}
                    className="h-full rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)] dark:border-zinc-800 dark:bg-zinc-900/50"
                  >
                    {item.period && (
                      <span className="rounded-md bg-zinc-100 px-2.5 py-0.5 font-mono text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        {item.period}
                      </span>
                    )}
                    <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {t(item.title)}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {t(item.organization)}
                      {item.location ? ` · ${t(item.location)}` : ""}
                    </p>
                    {item.summary && (
                      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
                        {t(item.summary)}
                      </p>
                    )}
                    {item.bullets && item.bullets[locale].length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.bullets[locale].map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= COMPETITIONS ================= */}
        <CompetitionsSection />

        {/* ================= CONTACT ================= */}
        <ContactSection />
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
          <p>© 2026 {personal.name}. Portfolio.</p>
          <div className="flex items-center gap-4 font-mono">
            <Link href="/cv" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
              CV
            </Link>
            <a
              href="#"
              className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {isVi ? "↑ Lên đầu trang" : "↑ Back to top"}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
