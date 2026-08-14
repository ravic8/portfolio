import React from "react";
import { Link } from "react-router-dom";
import type { Project } from "../config/siteConfig";
import Reveal from "./Reveal";

export default function ProjectCard({
  p,
  delay = 0,
}: {
  p: Project;
  /** kept for callers that still pass a gallery handler */
  onOpen?: (p: Project, start?: number) => void;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="card card-hover group relative flex h-full flex-col">
        {/* meta row */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip chip-accent">{p.status}</span>
          <span className="chip">{p.category}</span>
          {p.period && (
            <span className="ml-auto font-mono text-2xs text-faint">
              {p.period}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
          <Link
            to={`/projects/${p.slug}`}
            className="transition after:absolute after:inset-0 group-hover:text-accent"
          >
            {p.title}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-2xs text-faint">{p.kicker}</p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {p.summary}
        </p>

        {p.metrics && p.metrics.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-4">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-base font-semibold text-ink">
                  {m.value}
                </div>
                <div className="text-2xs text-faint">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 6).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {p.tech.length > 6 && (
            <span className="chip">+{p.tech.length - 6}</span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="text-muted transition group-hover:text-accent">
            Read case study →
          </span>
          {p.repo ? (
            // relative + z-10 keeps this clickable above the card-wide link overlay
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 font-mono text-2xs text-faint transition hover:text-accent"
            >
              source ↗
            </a>
          ) : (
            <span
              className="font-mono text-2xs text-faint"
              title="Private repository — described here as a case study"
            >
              private
            </span>
          )}
        </div>
      </article>
    </Reveal>
  );
}
