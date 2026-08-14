// src/pages/Blog.tsx
import React from "react";
import { Link } from "react-router-dom";
import { siteConfig, type Blog as BlogPost } from "../config/siteConfig";
import BlogCard from "../components/BlogCard";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

export default function Blog() {
  const posts: BlogPost[] = siteConfig.blogs
    .slice()
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort();
  const [query, setQuery] = React.useState("");
  const [tag, setTag] = React.useState<string | null>(null);

  const filtered = posts.filter((p) => {
    const q = query.trim().toLowerCase();
    const hit =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return hit && (!tag || p.tags.includes(tag));
  });

  return (
    <>
      <Seo
        title={`Writing — ${siteConfig.name}`}
        description={`Notes and write-ups by ${siteConfig.name}.`}
        path="/blog"
      />

      <section className="border-b border-line">
        <div className="container-max py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow">Writing</p>
            <h1 className="section-title text-3xl sm:text-4xl">Notes</h1>
            <p className="lede">
              Write-ups on retrieval, agent workflows, streaming platforms, and
              what breaks when they meet production.
            </p>
          </Reveal>

          {posts.length > 0 && (
            <Reveal delay={0.06}>
              <div className="mt-8 flex flex-wrap gap-3">
                <input
                  className="field max-w-xs"
                  placeholder="Search posts…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select
                  className="field max-w-[12rem]"
                  value={tag ?? ""}
                  onChange={(e) => setTag(e.target.value || null)}
                >
                  <option value="">All tags</option>
                  {allTags.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="container-max py-12 sm:py-16">
        {posts.length === 0 ? (
          <Reveal>
            <div className="card mx-auto max-w-xl text-center">
              <p className="font-mono text-2xs uppercase tracking-widest2 text-accent">
                Nothing published yet
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                I write in code before I write in prose. Until the first post
                lands, the case studies are the closest thing to a technical
                write-up.
              </p>
              <Link to="/projects" className="btn btn-outline mt-6">
                Read the case studies
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-4">
            {filtered.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
            {!filtered.length && (
              <p className="py-12 text-center text-muted">No posts match.</p>
            )}
          </div>
        )}
      </section>
    </>
  );
}
