import React from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

export default function About() {
  const { name, about, resumeUrl } = siteConfig;
  const exps = about.experience;

  return (
    <>
      <Seo
        title={`About — ${name}`}
        description="Forward deployed engineer with 10+ years of professional experience across generative AI, data platforms, time-series ML, and full-stack delivery."
        path="/about"
      />

      {/* Intro */}
      <section className="border-b border-line">
        <div className="container-max py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow">About</p>
            <h1 className="section-title text-3xl sm:text-4xl">
              {siteConfig.role}, by preference and by practice
            </h1>
            <div className="mt-6 max-w-prose2 space-y-4 text-[15px] leading-relaxed text-muted">
              {about.summary.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline mt-7"
            >
              Download résumé ↗
            </a>
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="container-max py-14 sm:py-16">
        <Reveal>
          <p className="eyebrow">Career</p>
          <h2 className="section-title">Where I've done it</h2>
        </Reveal>

        <div className="mt-10 space-y-px">
          {exps.map((exp, i) => (
            <Reveal key={`${exp.company}-${i}`} delay={Math.min(i, 4) * 0.05}>
              <article className="group border-t border-line py-8 last:border-b">
                <div className="grid gap-5 lg:grid-cols-[13rem_1fr] lg:gap-10">
                  <div className="lg:pt-0.5">
                    <div className="font-mono text-2xs text-accent">
                      {exp.period}
                    </div>
                    <div className="mt-2 text-sm font-medium text-ink">
                      {exp.company}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm text-faint">{exp.domain}</p>

                    {exp.context && (
                      <p className="mt-3 text-sm italic leading-relaxed text-faint">
                        {exp.context}
                      </p>
                    )}

                    <ul className="mt-4 space-y-2.5">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex gap-3">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span className="text-[15px] leading-relaxed text-muted">
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {exp.tech?.length ? (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-max py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow">Toolkit</p>
            <h2 className="section-title">What I work with</h2>
            <p className="lede">
              Grouped by how I actually use them, strongest area first.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {about.skills.map((group, i) => (
              <Reveal key={group.title} delay={Math.min(i, 5) * 0.05}>
                <div className="card h-full">
                  <h3 className="text-sm font-semibold text-ink">
                    {group.title}
                  </h3>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 text-sm text-faint">
              Security and governance is the area I am actively growing —{" "}
              <Link to="/security" className="link-underline">
                more on that here
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Education / certs / achievements */}
      <section className="container-max py-14 sm:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          <Reveal>
            <Panel title="Education" items={about.education} />
          </Reveal>
          <Reveal delay={0.05}>
            <Panel title="Achievements" items={about.achievements} />
          </Reveal>
          <Reveal delay={0.1}>
            <Panel title="Certifications" items={about.certifications} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Panel({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="card h-full">
      <h2 className="font-mono text-2xs uppercase tracking-widest2 text-accent">
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((e) => (
          <li key={e} className="text-sm leading-relaxed text-muted">
            {e}
          </li>
        ))}
      </ul>
    </div>
  );
}
