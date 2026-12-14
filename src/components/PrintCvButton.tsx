"use client";

import { Printer } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function PrintCvButton() {
  const { locale } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
    >
      <Printer className="h-3.5 w-3.5" />
      {locale === "vi" ? "In / Lưu PDF" : "Print / Save PDF"}
    </button>
  );
}
