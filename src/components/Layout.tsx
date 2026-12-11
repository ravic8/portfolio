import type { ReactNode } from "react";
import { siteConfig } from "../config/siteConfig";
import ContactDialog from "./ContactDialog";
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
          className="container-max grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 sm:flex sm:justify-between"
        >
          <a href="/" className="shrink-0 text-[15px] font-bold tracking-tight">
            {siteConfig.name}
          </a>
          <div className="order-last col-span-2 flex flex-wrap gap-x-3 gap-y-1 text-sm sm:order-none sm:gap-x-7">
            <a href="#demos" className="py-2 text-muted hover:text-ink">Products</a>
            <a href="#experience" className="py-2 text-muted hover:text-ink">Experience</a>
            <a href="#education" className="py-2 text-muted hover:text-ink">Education</a>
            <div className="flex gap-x-3 sm:gap-x-7">
              <a href="#interests" className="py-2 text-muted hover:text-ink">Interests</a>
              <a href={siteConfig.linkedin} className="py-2 text-muted hover:text-ink" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <ThemeToggle />
        </nav>
      </header>
      <main id="main" className="container-max scroll-mt-28" tabIndex={-1}>
        {children}
      </main>
      <footer className="container-max">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-6 text-sm">
          <span className="text-muted">{siteConfig.name}</span>
          <ContactDialog />
        </div>
      </footer>
    </div>
  );
}
