import Seo from "../components/Seo";
import { siteConfig } from "../config/siteConfig";

const { bio, demos, education, name, skills } = siteConfig;
const [intro, ...projects] = bio;

export default function HomePage() {
  return (
    <>
      <Seo title={siteConfig.title} description={bio.join(" ")} />
      <section
        aria-labelledby="about"
        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 rounded-3xl border border-line bg-surface bg-gradient-to-br from-surface via-surface to-accent/[.04] p-5 sm:gap-x-7 sm:p-7 md:gap-x-10 lg:p-8"
      >
        <h1
          id="about"
          className="scroll-mt-28 text-[clamp(1.65rem,7vw,2.35rem)] font-semibold leading-[1.04] tracking-tight sm:self-end sm:text-5xl"
        >
          {name}
        </h1>
        <img
          src="/portrait.jpg"
          alt={`Portrait of ${name}`}
          width={2436}
          height={3265}
          className="col-start-2 row-start-1 aspect-[3/4] w-[4.25rem] rounded-xl border border-line object-cover sm:row-span-2 sm:w-36 sm:rounded-2xl md:w-44 lg:w-48"
        />
        <div className="col-span-2 space-y-3 self-start sm:col-span-1">
          <p className="text-base font-medium leading-relaxed text-ink sm:text-lg">{intro}</p>
          {projects.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-muted">{paragraph}</p>
          ))}
        </div>
      </section>

      <section id="demos" aria-labelledby="demo-title" className="scroll-mt-28">
        <h2 id="demo-title" className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">Product demos</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="card flex flex-col gap-3 border-accent/[.35] p-5 lg:p-6">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold">{demos.stream.title}</h3>
              <a
                href={demos.stream.chain8Url}
                className="link-underline inline-flex items-baseline gap-1 text-sm font-medium"
                target="_blank"
                rel="noreferrer"
              >
                Chain8 website <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="text-sm leading-relaxed text-muted">{demos.stream.description}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-3">
              <a href={demos.stream.live} className="btn btn-primary" target="_blank" rel="noreferrer">
                Open live stream <span className="text-xs font-normal">(sign-in)</span>
              </a>
              <a href={demos.stream.request} className="link-underline text-sm">
                Request access
              </a>
            </div>
          </article>
          <article className="card flex flex-col gap-3 p-5 lg:p-6">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold">{demos.v8.title}</h3>
              <p className="text-sm font-medium text-muted">{demos.v8.status}</p>
            </div>
            <p className="text-sm leading-relaxed text-muted">{demos.v8.description}</p>
            <div className="mt-auto border-t border-line pt-3">
              <a href={demos.v8.request} className="btn btn-primary">
                Request a v8 walkthrough
              </a>
            </div>
          </article>
        </div>
      </section>

      <div id="education" className="grid scroll-mt-28 gap-4 md:grid-cols-[1fr_2fr]">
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
