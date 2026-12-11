import ProductPreview from "../components/ProductPreview";
import Seo from "../components/Seo";
import { siteConfig } from "../config/siteConfig";
import "./HomePage.css";

const { currentProject, education, experience, interests, products, skills } = siteConfig;

export default function HomePage() {
  return (
    <>
      <Seo title={siteConfig.title} description={siteConfig.description} />
      <section className="portfolio-hero" aria-labelledby="about">
        <div className="hero-copy">
          <h1 id="about">I build agentic AI systems<br className="hidden md:block" /> <span>and real-time data platforms.</span></h1>
          <p>{siteConfig.intro}</p>
          <a href="#demos" className="hero-action">Explore my work <span aria-hidden="true">↓</span></a>
        </div>
        <img
          src="/portrait.jpg"
          alt={`Portrait of ${siteConfig.name}`}
          width={2436}
          height={3265}
          className="hero-portrait"
          fetchPriority="high"
        />
      </section>

      <section id="demos" aria-labelledby="products-title" className="portfolio-section">
        <h2 id="products-title" className="portfolio-section-title">Products</h2>
        <div className="product-grid">
          {(["lens", "stream"] as const).map((kind) => {
            const product = products[kind];
            return (
              <article key={kind} className={`product-card product-card--${kind}`}>
                <header className="product-header">
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>
                </header>
                <p className="product-description">{product.description}</p>
                <ProductPreview kind={kind} />
                <p className="product-engineering">{product.engineering}</p>
                <a className="product-link" href={product.url} target="_blank" rel="noreferrer">
                  Explore {product.name} <span aria-hidden="true">↗</span>
                </a>
              </article>
            );
          })}
        </div>
        <section className="current-project" aria-labelledby="current-project-title">
          <div>
            <h3 id="current-project-title">{currentProject.name}</h3>
            <p>{currentProject.description}</p>
          </div>
          <a className="hero-action" href={currentProject.walkthrough}>Request a v8 walkthrough</a>
        </section>
      </section>

      <section id="experience" aria-labelledby="experience-title" className="portfolio-section">
        <h2 id="experience-title" className="portfolio-section-title">Experience</h2>
        <div className="experience-list">
          {experience.map(({ company, website, role, description }) => (
            <article key={company} className="experience-entry">
              <header>
                <h3>
                  <a className="link-underline" href={website} target="_blank" rel="noreferrer">
                    {company} <span aria-hidden="true" className="text-sm text-faint">↗</span>
                  </a>
                </h3>
                {role && <p className="experience-role">{role}</p>}
              </header>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="education" aria-labelledby="background-title" className="portfolio-section">
        <h2 id="background-title" className="portfolio-section-title">Education &amp; skills</h2>
        <div className="background-grid">
          <div>
            <h3>{education.school}</h3>
            <p>{education.degrees}</p>
            <h3><a href={education.url} className="link-underline" target="_blank" rel="noreferrer">
              {education.achievement} <span aria-hidden="true">↗</span>
            </a></h3>
            <p>{education.result}</p>
          </div>
          <div>
            {skills.map(({ title, items }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{items.join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="interests" aria-labelledby="interests-title" className="portfolio-section">
        <h2 id="interests-title" className="portfolio-section-title">Interests</h2>
        <ul className="interest-list">
          {interests.map((interest) => <li key={interest}>{interest}</li>)}
        </ul>
      </section>
    </>
  );
}
