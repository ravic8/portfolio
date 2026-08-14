import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { siteConfig, type Project } from "../config/siteConfig";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const projects = siteConfig.projects as Project[];
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = projects[idx];

  React.useEffect(() => {
    if (!project) navigate("/projects", { replace: true });
  }, [project, navigate]);

  if (!project) return null;

  const prev = projects[idx - 1];
  const next = projects[idx + 1];

  return (
    <>
      <Seo
        title={`${project.title} — ${siteConfig.name}`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        type="article"
      />

      {/* Header */}
      <header className="border-b border-line">
        <div className="container-max py-12 sm:py-16">
          <Reveal>
            <nav className="flex items-center gap-2 font-mono text-2xs text-faint">
              <Link to="/projects" className="transition hover:text-accent">
                work
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-muted">{project.slug}</span>
            </nav>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="chip chip-accent">{project.status}</span>
              <span className="chip">{project.category}</span>
              {project.period && <span className="chip">{project.period}</span>}
            </div>

            <h1 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-2 font-mono text-xs text-faint">{project.kicker}</p>
            <p className="mt-5 max-w-prose2 text-base leading-relaxed text-muted">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  View source ↗
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Live site ↗
                </a>
              )}
              {!project.repo && (
                <span className="text-sm text-faint">
                  Private repository — documented here without code.
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </header>

      {/* Metrics band */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="border-b border-line bg-surface/40">
          <div className="container-max flex flex-wrap gap-x-14 gap-y-6 py-8">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="metric-value">{m.value}</div>
                <div className="metric-label">{m.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Body */}
      <article className="container-max py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_16rem] lg:gap-16">
          <div className="min-w-0 space-y-12">
            {project.problem && (
              <Block eyebrow="01" title="The problem">
                <p className="text-[15px] leading-relaxed text-muted">
                  {project.problem}
                </p>
              </Block>
            )}

            <Block eyebrow={project.problem ? "02" : "01"} title="Approach">
              <NumberedList items={project.approach} />
            </Block>

            {project.challenges?.length ? (
              <Block eyebrow="03" title="What made it hard">
                <NumberedList items={project.challenges} />
              </Block>
            ) : null}

            {project.optimizations?.length ? (
              <Block eyebrow="04" title="Optimisations">
                <NumberedList items={project.optimizations} />
              </Block>
            ) : null}

            {project.impact && (
              <Block eyebrow="05" title="Outcome">
                <p className="text-[15px] leading-relaxed text-muted">
                  {project.impact}
                </p>
              </Block>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card">
              <h2 className="font-mono text-2xs uppercase tracking-widest2 text-accent">
                Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              {project.tags?.length ? (
                <>
                  <h2 className="mt-7 font-mono text-2xs uppercase tracking-widest2 text-accent">
                    Domains
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </aside>
        </div>

        {/* Prev / next */}
        <nav className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              to={`/projects/${prev.slug}`}
              className="card card-hover group"
            >
              <div className="font-mono text-2xs text-faint">← Previous</div>
              <div className="mt-1.5 text-sm font-medium text-ink transition group-hover:text-accent">
                {prev.title}
              </div>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/projects/${next.slug}`}
              className="card card-hover group sm:text-right"
            >
              <div className="font-mono text-2xs text-faint">Next →</div>
              <div className="mt-1.5 text-sm font-medium text-ink transition group-hover:text-accent">
                {next.title}
              </div>
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}

/* ------------------------------------------------------------------ */

function Block({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-2xs text-accent">{eyebrow}</span>
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          {title}
        </h2>
      </div>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span
            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="text-[15px] leading-relaxed text-muted">{it}</span>
        </li>
      ))}
    </ul>
  );
}
