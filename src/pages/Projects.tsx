import React from "react";
import { siteConfig, type Project, type ProjectCategory } from "../config/siteConfig";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

const ALL = "All" as const;
type Filter = typeof ALL | ProjectCategory;

export default function Projects() {
  const projects = siteConfig.projects as Project[];

  const categories = React.useMemo<Filter[]>(() => {
    const seen: ProjectCategory[] = [];
    projects.forEach((p) => {
      if (!seen.includes(p.category)) seen.push(p.category);
    });
    return [ALL, ...seen];
  }, [projects]);

  const [filter, setFilter] = React.useState<Filter>(ALL);

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { [ALL]: projects.length };
    projects.forEach((p) => {
      map[p.category] = (map[p.category] ?? 0) + 1;
    });
    return map;
  }, [projects]);

  const visible = React.useMemo(
    () => (filter === ALL ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter]
  );

  const publicCount = projects.filter((p) => p.visibility === "public").length;

  return (
    <>
      <Seo
        title={`Work — ${siteConfig.name}`}
        description="Case studies across enterprise GenAI, industrial IoT telemetry, agentic data platforms, quantitative research infrastructure, and open-source streaming pipelines."
        path="/projects"
      />

      <section className="border-b border-line">
        <div className="container-max py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow">Work</p>
            <h1 className="section-title text-3xl sm:text-4xl">
              {projects.length} systems, end to end
            </h1>
            <p className="lede">
              Client platforms, internal tooling, products in build, and
              open-source pipelines. Private work is written up as a case study
              without code; {publicCount} of these link to source.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((c) => {
                const active = filter === c;
                return (
                  <button
                    key={c}
                    onClick={() => setFilter(c)}
                    aria-pressed={active}
                    className={[
                      "rounded-lg border px-3 py-1.5 text-sm transition",
                      active
                        ? "border-accent/50 bg-accent/10 text-accent"
                        : "border-line text-muted hover:border-accent/40 hover:text-ink",
                    ].join(" ")}
                  >
                    {c}
                    <span className="ml-1.5 font-mono text-2xs opacity-60">
                      {counts[c] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-max py-12 sm:py-16">
        <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ProjectCard key={p.slug} p={p} delay={Math.min(i, 5) * 0.05} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="py-16 text-center text-muted">
            Nothing in this category yet.
          </p>
        )}
      </section>
    </>
  );
}
