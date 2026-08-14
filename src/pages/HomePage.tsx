import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import { siteConfig, type Project } from "../config/siteConfig";

const HERO_STACK = [
  "Data",
  "Models",
  "APIs",
  "Interface",
  "Governance",
];

export default function HomePage() {
  const {
    name,
    tagline,
    headline,
    subheadline,
    description,
    metrics,
    capabilities,
    now,
    links,
    resumeUrl,
    projects,
  } = siteConfig;

  const reduce = useReducedMotion();

  const featured = React.useMemo(
    () => (projects as Project[]).slice(0, 3),
    [projects]
  );

  return (
    <>
      <Seo
        title={siteConfig.seoTitle}
        description={description}
        path="/"
      />

      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="container-max relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2.5"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-pulse-dot" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="eyebrow tracking-wider sm:tracking-widest2">
                  {tagline}
                </span>
              </motion.div>

              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
              >
                {headline}
              </motion.h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 max-w-prose2 text-base leading-relaxed text-muted sm:text-lg"
              >
                {subheadline}
              </motion.p>

              {/* Ownership chain */}
              <motion.div
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-2"
              >
                {HERO_STACK.map((step, i) => (
                  <React.Fragment key={step}>
                    {i > 0 && (
                      <span className="font-mono text-xs text-faint" aria-hidden="true">
                        →
                      </span>
                    )}
                    <span className="chip chip-accent">{step}</span>
                  </React.Fragment>
                ))}
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.26 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <Link to="/projects" className="btn btn-primary">
                  See the work
                </Link>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Résumé
                </a>
                <div className="ml-1 flex items-center gap-1">
                  <IconLink href={links.github} label="GitHub">
                    <GithubIcon />
                  </IconLink>
                  <IconLink href={links.linkedin} label="LinkedIn">
                    <LinkedinIcon />
                  </IconLink>
                  <IconLink href={links.email} label="Email">
                    <MailIcon />
                  </IconLink>
                </div>
              </motion.div>
            </div>

            {/* Portrait */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-sm lg:max-w-none"
            >
              <div className="absolute -inset-3 rounded-[1.75rem] border border-line/60" aria-hidden="true" />
              <img
                src="/portrait.jpg"
                alt={name}
                width={640}
                height={800}
                className="relative aspect-[4/5] w-full rounded-2xl border border-line object-cover shadow-lift"
              />
              <div className="absolute -bottom-4 left-4 right-4 rounded-xl border border-line bg-surface/95 px-4 py-3 backdrop-blur">
                <div className="font-mono text-2xs uppercase tracking-wider text-faint">
                  Currently
                </div>
                <div className="mt-0.5 text-sm text-ink">
                  Enterprise GenAI platform · SAP delivery
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- METRICS ---------------- */}
      <section className="border-b border-line bg-surface/40">
        <div className="container-max grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="px-1 lg:border-l lg:border-line lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                <div className="metric-value">{m.value}</div>
                <div className="metric-label">{m.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- CAPABILITIES ---------------- */}
      <section className="container-max py-16 sm:py-20">
        <Reveal>
          <p className="eyebrow">What I do</p>
          <h2 className="section-title">
            Breadth of ownership, with depth where it counts
          </h2>
          <p className="lede">
            A forward deployed engineer is judged on whether the whole thing
            works in the customer's environment. These are the layers I take
            responsibility for — labelled honestly by how deep I actually go.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <article className="card card-hover h-full">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-ink">{c.title}</h3>
                  <span className="chip shrink-0">{c.depth}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.items.map((it) => (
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

      {/* ---------------- FEATURED WORK ---------------- */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-max py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 className="section-title">Systems that went live</h2>
              </div>
              <Link
                to="/projects"
                className="text-sm text-muted transition hover:text-accent"
              >
                All {projects.length} projects →
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <Link
                  to={`/projects/${p.slug}`}
                  className="card card-hover group flex h-full flex-col"
                >
                  <div className="flex items-center gap-2">
                    <span className="chip chip-accent">{p.status}</span>
                    <span className="font-mono text-2xs text-faint">
                      {p.period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-ink transition group-hover:text-accent">
                    {p.title}
                  </h3>
                  <p className="mt-1 font-mono text-2xs text-faint">{p.kicker}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {p.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- NOW ---------------- */}
      <section className="container-max py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Now</p>
            <h2 className="section-title">What I'm working on</h2>
            <p className="lede">
              Updated {new Date().toLocaleDateString("en-GB", {
                month: "long",
                year: "numeric",
              })}.
            </p>
            <Link to="/contact" className="btn btn-primary mt-6">
              Start a conversation
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="divide-y divide-line border-y border-line">
              {now.map((item, i) => (
                <li key={item} className="flex gap-4 py-4">
                  <span className="mt-0.5 font-mono text-2xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-lg text-muted transition hover:bg-raised hover:text-accent"
    >
      {children}
    </a>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.65h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.34-.03-3.07-1.9-3.07-1.9 0-2.2 1.46-2.2 2.97V21h-4V9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="m3.5 7.5 8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
