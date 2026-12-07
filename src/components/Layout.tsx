import type { ReactNode } from "react";
import { siteConfig } from "../config/siteConfig";
import ThemeToggle from "./ThemeToggle";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-ink"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="container-max grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 md:flex md:justify-between"
        >
          <a href="/" className="shrink-0 text-sm font-semibold tracking-tight">
            {siteConfig.name}
          </a>
          <div className="order-last col-span-2 flex flex-wrap gap-x-5 gap-y-2 py-0.5 text-sm md:order-none">
            <a href="#demos" className="text-muted hover:text-ink">Demos</a>
            <a href="#education" className="text-muted hover:text-ink">Education &amp; skills</a>
          </div>
          <ThemeToggle />
        </nav>
      </header>
      <main id="main" className="container-max scroll-mt-28 space-y-8 pb-10 pt-6 sm:space-y-10 sm:pb-14 sm:pt-9" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
