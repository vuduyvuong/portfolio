"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Globe,
  Images,
  Layers,
  X,
} from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

const uniqueCategories = Array.from(
  new Set(portfolioData.projects.map((p) => p.category))
);
const categories = ["All", ...uniqueCategories];

function getProjectPhotos(project: Project): string[] {
  if (project.images && project.images.length > 0) return project.images;
  if (project.image) return [project.image];
  return [];
}

export function ProjectsSection() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const openGallery = (project: Project, photoIdx = 0) => {
    setSelectedProject(project);
    setActivePhotoIndex(photoIdx);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const photos = getProjectPhotos(selectedProject);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (photos.length > 1 && e.key === "ArrowRight") {
        setActivePhotoIndex((prev) => (prev + 1) % photos.length);
      } else if (photos.length > 1 && e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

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
              ? "Các dự án cá nhân, đồ án học tập và sản phẩm dự thi thực tế đã triển khai. Bấm vào ảnh hoặc tiêu đề để xem gallery đầy đủ."
              : "Personal projects, academic work, and competition prototypes shipped. Click any cover image or title to browse the full gallery."}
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
            <ProjectCard
              key={project.id}
              project={project}
              locale={locale}
              t={t}
              onOpenGallery={openGallery}
            />
          ))}
        </div>
      )}

      {/* ================= PROJECT GALLERY LIGHTBOX MODAL ================= */}
      {selectedProject && (() => {
        const modalPhotos = getProjectPhotos(selectedProject);
        const currentPhoto = modalPhotos[activePhotoIndex] ?? modalPhotos[0];
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Main Gallery Viewer */}
              {currentPhoto && (
                <div className="relative bg-zinc-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentPhoto}
                    alt={`${t(selectedProject.title)} — ${activePhotoIndex + 1}`}
                    className="max-h-[480px] w-full object-contain"
                  />

                  {modalPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() =>
                          setActivePhotoIndex(
                            (activePhotoIndex - 1 + modalPhotos.length) % modalPhotos.length
                          )
                        }
                        className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-zinc-950/75 p-2 text-white backdrop-blur-xs transition-colors hover:bg-zinc-900"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() =>
                          setActivePhotoIndex((activePhotoIndex + 1) % modalPhotos.length)
                        }
                        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-zinc-950/75 p-2 text-white backdrop-blur-xs transition-colors hover:bg-zinc-900"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>

                      {/* Counter Pill */}
                      <span className="absolute top-3 right-3 rounded-full bg-zinc-950/75 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-xs">
                        {activePhotoIndex + 1} / {modalPhotos.length}
                      </span>

                      {/* Thumbnail Selector */}
                      <div className="flex flex-wrap items-center justify-center gap-2 bg-zinc-900/95 px-4 py-2.5">
                        {modalPhotos.map((url, idx) => (
                          <button
                            key={url}
                            type="button"
                            onClick={() => setActivePhotoIndex(idx)}
                            className={`h-12 w-18 overflow-hidden rounded-md border-2 bg-zinc-800 transition-all ${
                              idx === activePhotoIndex
                                ? "border-white opacity-100"
                                : "border-transparent opacity-55 hover:opacity-90"
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={url}
                              alt={`${t(selectedProject.title)} ${idx + 1}`}
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Project Details inside Modal */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                        {selectedProject.category}
                      </span>
                      {selectedProject.period && (
                        <span className="font-mono text-xs text-zinc-500">
                          {selectedProject.period}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                      {t(selectedProject.title)}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {t(selectedProject.role)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close"
                    className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {t(selectedProject.description)}
                </p>

                {selectedProject.highlights && selectedProject.highlights[locale].length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-zinc-100 pt-4 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                    {selectedProject.highlights[locale].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    )}
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}

function ProjectCard({
  project,
  locale,
  t,
  onOpenGallery,
}: {
  project: Project;
  locale: "vi" | "en";
  t: (text: { vi: string; en: string }) => string;
  onOpenGallery: (project: Project, photoIdx?: number) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const photos = getProjectPhotos(project);
  const coverPhoto = photos[0];
  const showImage = Boolean(coverPhoto && !imgFailed);

  return (
    <article className="group grid overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all duration-200 hover:border-zinc-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:grid-cols-12 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700">
      {/* Left Visual / Photo + Thumbnail Strip Column */}
      <div className="flex flex-col border-b border-zinc-100 bg-zinc-100 md:col-span-5 md:border-r md:border-b-0 dark:border-zinc-800 dark:bg-zinc-900">
        <button
          type="button"
          onClick={() => onOpenGallery(project, 0)}
          className="relative aspect-[16/10] w-full flex-1 overflow-hidden text-left md:min-h-[220px]"
        >
          {showImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverPhoto}
              alt={t(project.title)}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 p-5 text-white">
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
              </div>
            </div>
          )}

          {photos.length > 1 && (
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-zinc-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
              <Images className="h-3 w-3" />
              {photos.length} {locale === "vi" ? "ảnh" : "photos"}
            </span>
          )}
        </button>

        {/* Thumbnail Strip when project has multiple images */}
        {photos.length > 1 && (
          <div className="grid grid-cols-4 gap-1.5 border-t border-zinc-200/80 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950/60">
            {photos.slice(0, 4).map((url, idx) => {
              const extraCount = idx === 3 && photos.length > 4 ? photos.length - 4 : 0;
              return (
                <button
                  key={url}
                  type="button"
                  onClick={() => onOpenGallery(project, idx)}
                  className="relative aspect-[16/10] overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-200 transition-opacity hover:opacity-85 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`${t(project.title)} ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  {extraCount > 0 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-zinc-950/65 font-mono text-xs font-semibold text-white">
                      +{extraCount}
                    </span>
                  )}
                </button>
              );
            })}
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
            <button
              type="button"
              onClick={() => onOpenGallery(project, 0)}
              className="text-left transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
            >
              {t(project.title)}
            </button>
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

          <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
            {photos.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenGallery(project, 0)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                <Images className="h-3.5 w-3.5" />
                {locale === "vi" ? `Xem ${photos.length} ảnh` : `View ${photos.length} photos`}
              </button>
            )}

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
        </div>
      </div>
    </article>
  );
}
