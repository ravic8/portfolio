import Seo from "../components/Seo";
import { siteConfig } from "../config/siteConfig";

const { bio, demos, education, name, skills } = siteConfig;

export default function HomePage() {
  return (
    <>
      <Seo title={siteConfig.title} description={bio} />
      <section aria-labelledby="about" className="relative isolate overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 -z-10 grid-bg mask-fade-b opacity-30" aria-hidden="true" />
        <div className="container-max grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-4 py-8 sm:gap-x-12 sm:gap-y-5 sm:py-12">
          <h1 id="about" className="scroll-mt-28 text-[clamp(1.8rem,8vw,2.25rem)] font-semibold tracking-tight sm:self-end sm:text-5xl lg:text-6xl">
            {name}
          </h1>
          <img
            src="/portrait.jpg"
            alt={`Portrait of ${name}`}
            width={2436}
            height={3265}
            className="col-start-2 row-start-1 aspect-[3/4] w-16 rounded-xl border border-line object-cover shadow-soft sm:row-span-2 sm:w-36 sm:rounded-2xl lg:w-40"
          />
          <p className="col-span-2 max-w-2xl self-start text-base leading-relaxed text-muted sm:col-span-1">
            {bio}
          </p>
        </div>
      </section>

      <section id="demos" aria-labelledby="demo-title" className="scroll-mt-28 border-b border-line bg-surface/40">
        <div className="container-max py-8 sm:py-10">
          <h2 id="demo-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Product demos</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="card flex flex-col gap-3 border-accent/30">
              <h3 className="text-lg font-semibold">{demos.stream.title}</h3>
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
            <article className="card flex flex-col gap-3 border-accent/30">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold">{demos.v8.title}</h3>
                <p className="text-xs font-medium text-muted">{demos.v8.status}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted">{demos.v8.description}</p>
              <div className="mt-auto pt-1">
                <a href={demos.v8.request} className="btn btn-primary">
                  Request a v8 walkthrough
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div id="education" className="container-max grid scroll-mt-28 gap-4 py-8 md:grid-cols-[1fr_2fr] sm:py-10">
        <section aria-labelledby="education-title" className="card">
          <h2 id="education-title" className="text-xl font-semibold tracking-tight">Education</h2>
          <p className="mt-3 text-sm font-medium">{education.school}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{education.degrees}</p>
          <a href={education.url} className="link-underline mt-4 inline-block text-sm font-medium" target="_blank" rel="noreferrer">
            {education.achievement}
          </a>
          <p className="mt-1 text-sm text-muted">{education.result}</p>
        </section>
        <section aria-labelledby="skills-title" className="card">
          <h2 id="skills-title" className="text-xl font-semibold tracking-tight">Skills</h2>
          {skills.map(({ title, items }) => (
            <div key={title} className="mt-3">
              <h3 className="text-sm font-medium">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{items.join(", ")}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
