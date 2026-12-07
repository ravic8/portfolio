import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { experience, siteConfig } from "../config/siteConfig";

const { bio, demos, education, email, links, name, phone, skills } = siteConfig;

export default function HomePage() {
  return (
    <>
      <Seo title={siteConfig.title} description={bio} />
      <section aria-labelledby="about" className="relative isolate overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 -z-10 grid-bg mask-fade-b opacity-30" aria-hidden="true" />
        <div className="container-max grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-5 py-8 sm:gap-x-12 sm:py-12 lg:py-14">
          <div className="min-w-0 self-end">
            <h1 id="about" className="scroll-mt-28 text-[clamp(1.8rem,8vw,2.25rem)] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {name}
            </h1>
            <p className="mt-2 text-lg font-medium text-accent sm:text-xl">
              {siteConfig.role}
            </p>
          </div>
          <img
            src="/portrait.jpg"
            alt={`Portrait of ${name}`}
            width={2436}
            height={3265}
            className="col-start-2 row-start-1 aspect-[3/4] w-20 rounded-xl border border-line object-cover shadow-soft sm:row-span-2 sm:w-44 sm:rounded-2xl lg:w-48"
          />
          <div className="col-span-2 min-w-0 self-start sm:col-span-1">
            <p className="max-w-lg text-base leading-relaxed text-ink">
              {bio}
            </p>
            <address id="contact" className="mt-5 scroll-mt-28 space-y-2 not-italic text-sm text-muted">
              <p>{siteConfig.location} <span aria-hidden="true">·</span> {siteConfig.availability}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                <li><a className="link-underline" href={`mailto:${email}`}>{email}</a></li>
                <li><a className="link-underline" href={`tel:${phone.replace(/ /g, "")}`}>{phone}</a></li>
                <li><a className="link-underline" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li><a className="link-underline" href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
              </ul>
            </address>
          </div>
        </div>
      </section>

      <section id="demos" aria-labelledby="demo-title" className="scroll-mt-28 border-b border-line bg-surface/40">
        <div className="container-max py-8 sm:py-10">
          <h2 id="demo-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Product demos</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="card flex flex-col gap-3 border-accent/30">
              <h3 className="text-lg font-semibold">{demos.v8.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{demos.v8.description}</p>
              <div className="mt-auto pt-1">
                <a href={demos.v8.request} className="btn btn-primary">
                  Request a v8 walkthrough
                </a>
              </div>
            </article>
            <article className="card flex flex-col gap-3 border-accent/30">
              <h3 className="text-lg font-semibold">
                <a href={demos.stream.companyUrl} className="link-underline" target="_blank" rel="noreferrer">
                  {demos.stream.company}
                </a>
                <span className="mx-2 text-muted" aria-hidden="true">/</span>
                {demos.stream.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{demos.stream.description}</p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
                <a href={demos.stream.live} className="btn btn-primary" target="_blank" rel="noreferrer">
                  Open live stream <span className="text-xs font-normal">(sign-in)</span>
                </a>
                <a href={demos.stream.request} className="link-underline text-sm">
                  Request access
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="container-max grid gap-10 py-9 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8 lg:py-11">
        <section id="experience" aria-labelledby="experience-title" className="min-w-0 scroll-mt-28">
          <h2 id="experience-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Experience</h2>
          <div className="mt-5 space-y-4">
            {experience.map(({ company, website, role, period, highlights, caseStudy }) => (
              <article key={caseStudy.slug} id={caseStudy.slug} className="card scroll-mt-28">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold">
                    {website ? (
                      <a href={website} className="link-underline" target="_blank" rel="noreferrer">{company}</a>
                    ) : company}
                  </h3>
                  <p className="font-mono text-xs text-muted">{period}</p>
                </div>
                <p className="mt-1 text-sm font-medium text-ink">{role}</p>
                {highlights.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                    {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
                <Link
                  to={`/projects/${caseStudy.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-transparent underline-offset-4 hover:decoration-current"
                  aria-label={`${company} case study`}
                >
                  Read case study <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <aside id="education" aria-label="Education and skills" className="scroll-mt-28 self-start">
          <div className="card space-y-6">
            <section aria-labelledby="education-title">
              <h2 id="education-title" className="text-xl font-semibold tracking-tight">Education</h2>
              <p className="mt-3 text-sm font-medium">{education.school}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{education.degrees}</p>
              <a href={education.url} className="link-underline mt-4 inline-block text-sm font-medium" target="_blank" rel="noreferrer">
                {education.achievement}
              </a>
              <p className="mt-1 text-sm text-muted">{education.result}</p>
            </section>
            <section aria-labelledby="skills-title" className="border-t border-line pt-5">
              <h2 id="skills-title" className="text-xl font-semibold tracking-tight">Skills</h2>
              {skills.map(({ title, items }) => (
                <div key={title} className="mt-4">
                  <h3 className="text-sm font-medium">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{items.join(", ")}</p>
                </div>
              ))}
            </section>
          </div>
        </aside>
      </div>
    </>
  );
}
