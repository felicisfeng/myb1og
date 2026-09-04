import type { ReactNode } from "react";
import "../globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeScript } from "@/components/theme-script";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body className="font-sans antialiased">
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-50 bg-paper-ink px-4 py-3 text-paper focus:not-sr-only dark:bg-night-ink dark:text-night">
          Skip to content
        </a>
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-8 sm:px-10 sm:py-12 lg:px-12">
          <SiteHeader />
          <main id="main-content" className="flex-1">{children}</main>
          <SiteFooter locale="en" />
        </div>
      </body>
    </html>
  );
}
