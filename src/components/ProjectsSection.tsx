"use client";

import { useState } from "react";
import { ArrowUpRight, FolderGit2, Globe, Layers } from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

const uniqueCategories = Array.from(
  new Set(portfolioData.projects.map((p) => p.category))
);
const categories = ["All", ...uniqueCategories];

export function ProjectsSection() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="du-an" className="scroll-mt-24 py-20">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {locale === "vi" ? "01 / Dự án tiêu biểu" : "01 / Featured Projects"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {locale === "vi" ? "Dự án đã thực hiện" : "Projects Built"}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {locale === "vi"
              ? "Các dự án cá nhân, đồ án học tập và sản phẩm dự thi thực tế đã triển khai."
              : "Personal projects, academic work, and competition prototypes built and shipped."}
          </p>
        </div>

        {/* Category Filter */}
        {categories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const label = cat === "All" ? (locale === "vi" ? "Tất cả" : "All") : cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 1-Column Horizontal Showcase List */}
      {filteredProjects.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {locale === "vi"
              ? "Các dự án thực tế đang được cập nhật."
              : "Projects are currently being updated."}
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} t={t} />
          ))}
        </div>
      )}
    </section>
  );
}

function ProjectCard({
  project,
  locale,
  t,
}: {
  project: Project;
  locale: "vi" | "en";
  t: (text: { vi: string; en: string }) => string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image && !imgFailed);

  return (
    <article className="group grid overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all duration-200 hover:border-zinc-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:grid-cols-12 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700">
      {/* Left Visual / Photo Column */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-100 bg-zinc-100 md:col-span-5 md:aspect-auto md:min-h-[260px] md:border-r md:border-b-0 dark:border-zinc-800 dark:bg-zinc-900">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={t(project.title)}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          /* Clean Minimalist Browser / App Preview Fallback */
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 p-5 text-white">
            {/* Window Bar */}
            <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-500" />
                <span className="h-2 w-2 rounded-full bg-zinc-500" />
                <span className="h-2 w-2 rounded-full bg-zinc-500" />
              </div>
              <span className="truncate font-mono text-[10px] text-zinc-300">
                {project.demoUrl
                  ? project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                  : project.category}
              </span>
            </div>

            {/* Center Visual */}
            <div className="my-auto py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                {project.demoUrl ? (
                  <Globe className="h-5 w-5" />
                ) : (
                  <Layers className="h-5 w-5" />
                )}
              </div>
              <p className="mt-3 text-base font-semibold tracking-tight text-white">
                {t(project.title)}
              </p>
              <p className="mt-1 font-mono text-[11px] text-zinc-400">
                {project.techStack.join(" · ")}
              </p>
            </div>

            {/* Bottom Hint */}
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span>{project.category}</span>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-200 hover:text-white"
                >
                  Live Preview
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right Content Column */}
      <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300">
              {project.category}
            </span>
            {project.period && (
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {project.period}
              </span>
            )}
          </div>

          <h3 className="mt-3.5 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {t(project.title)}
          </h3>
          <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {t(project.role)}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {t(project.description)}
          </p>

          {project.highlights && project.highlights[locale].length > 0 && (
            <ul className="mt-4 space-y-1.5 border-t border-zinc-100 pt-4 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800/80 dark:text-zinc-400">
              {project.highlights[locale].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.githubUrl || project.demoUrl) && (
            <div className="mt-5 flex items-center gap-5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
