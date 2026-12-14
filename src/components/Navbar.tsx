"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

const navLinks = [
  { href: "#du-an", label: { vi: "Dự án", en: "Projects" } },
  { href: "#ky-nang", label: { vi: "Kỹ năng", en: "Skills" } },
  { href: "#hoc-van", label: { vi: "Học vấn", en: "Education" } },
  { href: "#cuoc-thi", label: { vi: "Cuộc thi", en: "Competitions" } },
  { href: "#lien-he", label: { vi: "Liên hệ", en: "Contact" } },
];

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-[#FAFAFA]/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090B]/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 font-mono text-xs font-semibold text-white transition-transform group-hover:scale-105 dark:bg-zinc-100 dark:text-zinc-900">
            {portfolioData.personal.initials}
          </span>
          <span>{portfolioData.personal.shortName}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* VI | EN Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 font-mono text-[11px] dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setLocale("vi")}
              className={`rounded-md px-2 py-1 font-medium transition-colors ${
                locale === "vi"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-md px-2 py-1 font-medium transition-colors ${
                locale === "en"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={locale === "vi" ? "Chuyển giao diện sáng tối" : "Toggle color theme"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/cv"
            className="hidden items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 sm:inline-flex dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            <FileText className="h-3.5 w-3.5" />
            {locale === "vi" ? "Xem CV" : "Resume"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                {t(link.label)}
              </a>
            ))}
            <Link
              href="/cv"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              <FileText className="h-3.5 w-3.5" />
              {locale === "vi" ? "Xem & Tải CV" : "View & Print CV"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
