import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.role.vi}`,
  description: portfolioData.personal.bio.vi,
  openGraph: {
    title: `${portfolioData.personal.name} — ${portfolioData.personal.role.vi}`,
    description: portfolioData.personal.headline.vi,
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-[#FAFAFA] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white dark:bg-[#09090B] dark:text-zinc-100 dark:selection:bg-zinc-100 dark:selection:text-zinc-900">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
