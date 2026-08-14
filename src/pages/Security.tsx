import React from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

export default function Security() {
  const { security, name } = siteConfig;

  return (
    <>
      <Seo
        title={`Security & Governance — ${name}`}
        description="How I build access control, tenant isolation, grounding, observability, and auditability into AI systems so they can be deployed inside an enterprise."
        path="/security"
      />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-30"
          aria-hidden="true"
        />
        <div className="container-max relative py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow">Security &amp; governance</p>
            <h1 className="section-title max-w-3xl text-3xl sm:text-4xl">
              {security.headline}
            </h1>
            <p className="lede">{security.intro}</p>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="container-max py-14 sm:py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {security.pillars.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i, 5) * 0.05}>
              <article className="card card-hover h-full">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-2xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-base font-semibold text-ink">{p.title}</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {p.body}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.items.map((it) => (
                    <span key={it} className="chip">
                      {it}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Honest note */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-max py-12 sm:py-14">
          <Reveal>
            <div className="max-w-prose2">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-pulse-dot" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="eyebrow">In progress</span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {security.note}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/projects" className="btn btn-outline">
                  See how it shows up in the work
                </Link>
                <Link to="/contact" className="btn btn-primary">
                  Get in touch
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
