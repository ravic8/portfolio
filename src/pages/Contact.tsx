import React from "react";
import { siteConfig } from "../config/siteConfig";
import CopyField from "../components/CopyField";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

export default function Contact() {
  const { contact, links, email_g, name, resumeUrl } = siteConfig;

  const phoneDisplay = "+91 99405 99597";
  const phoneRaw = links.phone || "+919940599597";

  const [fromName, setFromName] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");

  const mailTo = React.useMemo(() => {
    const params = new URLSearchParams({
      subject: subject || "Hello from your website",
      body:
        (fromName ? `From: ${fromName}\n\n` : "") +
        (message || "Hi Raviteja, I'd like to talk about a project."),
    });
    return `${links.email}?${params.toString()}`;
  }, [fromName, subject, message, links.email]);

  return (
    <>
      <Seo
        title={`Contact — ${name}`}
        description={contact.hero_description}
        path="/contact"
      />

      {/* Header */}
      <section className="border-b border-line">
        <div className="container-max py-14 sm:py-16">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="section-title text-3xl sm:text-4xl">
              {contact.hero_title}
            </h1>
            <p className="lede">{contact.hero_description}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={links.email} className="btn btn-primary">
                Email me
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                LinkedIn ↗
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Résumé ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-max py-12 sm:py-16">
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Direct */}
          <Reveal>
            <div className="card h-full">
              <h2 className="font-mono text-2xs uppercase tracking-widest2 text-accent">
                Direct
              </h2>
              <div className="mt-4 grid gap-3">
                <CopyField label="Email" value={email_g} />
                <CopyField label="Phone" value={phoneRaw} />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={`tel:${phoneRaw}`} className="btn btn-outline !py-2 text-xs">
                  Call
                </a>
                <a
                  href={`https://wa.me/${phoneRaw.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline !py-2 text-xs"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          {/* Profiles */}
          <Reveal delay={0.05}>
            <div className="card h-full">
              <h2 className="font-mono text-2xs uppercase tracking-widest2 text-accent">
                Profiles
              </h2>
              <div className="mt-4 grid gap-1.5">
                <LinkRow label="GitHub" href={links.github} />
                <LinkRow label="LinkedIn" href={links.linkedin} />
                <LinkRow label="LeetCode" href={links.leetcode} />
                <LinkRow label="Code360" href={links.code360} />
              </div>
            </div>
          </Reveal>

          {/* Availability */}
          <Reveal delay={0.1}>
            <div className="card h-full">
              <h2 className="font-mono text-2xs uppercase tracking-widest2 text-accent">
                Availability
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {contact.availability}
              </p>
              <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Based in</dt>
                  <dd className="text-right text-ink">{contact.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Best channel</dt>
                  <dd className="text-right text-ink">Email</dd>
                </div>
              </dl>
              <p className="mt-5 text-sm leading-relaxed text-faint">
                {contact.note}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Compose */}
        <Reveal delay={0.05}>
          <div className="card mt-4">
            <h2 className="font-mono text-2xs uppercase tracking-widest2 text-accent">
              Compose
            </h2>
            <p className="mt-3 text-sm text-muted">
              This opens your own mail client with the message pre-filled —
              nothing is sent or stored by this site.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailTo;
              }}
              className="mt-5 grid gap-4 md:grid-cols-2"
            >
              <label className="grid gap-2">
                <span className="text-2xs uppercase tracking-wider text-faint">
                  Your name
                </span>
                <input
                  className="field"
                  value={fromName}
                  onChange={(e) => setFromName(e.target.value)}
                  placeholder="Jane Doe"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-2xs uppercase tracking-wider text-faint">
                  Subject
                </span>
                <input
                  className="field"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role / consulting / collaboration"
                />
              </label>

              <label className="grid gap-2 md:col-span-2">
                <span className="text-2xs uppercase tracking-wider text-faint">
                  Message
                </span>
                <textarea
                  className="field min-h-[140px] resize-y"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={"Hi Raviteja,\n\nWe're building ..."}
                />
              </label>

              <div className="md:col-span-2">
                <button type="submit" className="btn btn-primary">
                  Open in email client
                </button>
              </div>
            </form>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm text-faint">
            <a href={links.email} className="link-underline">
              {email_g}
            </a>{" "}
            · {phoneDisplay}
          </p>
        </Reveal>
      </section>
    </>
  );
}

function LinkRow({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center justify-between gap-4 rounded-lg border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-raised"
    >
      <span className="text-sm font-medium text-ink">{label}</span>
      <span className="font-mono text-2xs text-faint transition group-hover:text-accent">
        ↗
      </span>
    </a>
  );
}
