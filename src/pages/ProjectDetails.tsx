import { Link, Navigate, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import { experience, siteConfig } from "../config/siteConfig";

export default function ProjectDetails() {
  const { slug } = useParams();
  const position = experience.find(({ caseStudy }) => caseStudy.slug === slug);

  if (!position) return <Navigate to="/#experience" replace />;

  const { company, website, role, period, caseStudy } = position;
  const { stream } = siteConfig.demos;

  return (
    <>
      <Seo
        title={`${caseStudy.title} | ${siteConfig.name}`}
        description={caseStudy.sections[0].body}
        path={`/projects/${caseStudy.slug}`}
        type="article"
      />
      <article className="container-tight py-9 sm:py-14">
        <Link to={`/#${caseStudy.slug}`} className="link-underline inline-flex items-center gap-2 text-sm">
          <span aria-hidden="true">←</span> Experience
        </Link>
        <header className="mt-7 border-b border-line pb-6">
          {website ? (
            <a href={website} className="link-underline text-sm font-medium" target="_blank" rel="noreferrer">
              {company}
            </a>
          ) : (
            <p className="text-sm font-medium">{company}</p>
          )}
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {caseStudy.title}
          </h1>
          <p className="mt-3 text-sm text-muted">{role}</p>
          <p className="mt-1 font-mono text-xs text-muted">{period}</p>
        </header>
        <div className="divide-y divide-line">
          {caseStudy.sections.map(({ title, body }) => (
            <section key={title} className="py-6">
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-base leading-relaxed text-muted">{body}</p>
            </section>
          ))}
        </div>
        {caseStudy.slug === "nifty-stream" && (
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <a href={stream.live} className="btn btn-primary" target="_blank" rel="noreferrer">
              Open live stream <span className="text-xs font-normal">(sign-in)</span>
            </a>
            <a href={stream.request} className="link-underline text-sm">Request access</a>
          </div>
        )}
      </article>
    </>
  );
}
