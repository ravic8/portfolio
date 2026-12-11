import { useRef, useState } from "react";
import { siteConfig } from "../config/siteConfig";

const { email, linkedin } = siteConfig;

export default function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copyMessage, setCopyMessage] = useState("");

  function openDialog() {
    setCopyMessage("");
    dialog.current?.showModal();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyMessage("Email address copied.");
    } catch {
      setCopyMessage("Select the email address to copy it manually.");
    }
  }

  return (
    <>
      <button type="button" className="btn btn-outline" aria-haspopup="dialog" onClick={openDialog}>
        Get in touch
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="contact-title"
        aria-describedby="contact-description"
        className="m-auto w-[calc(100%_-_2rem)] max-w-md rounded-2xl border border-line bg-surface p-5 text-ink shadow-lift backdrop:bg-black/60 sm:p-7"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="contact-title" className="text-2xl font-bold tracking-tight">Get in touch</h2>
          <form method="dialog">
            <button type="submit" className="btn btn-ghost">Close</button>
          </form>
        </div>
        <p id="contact-description" className="mt-2 text-sm leading-relaxed text-muted">
          Reach me about roles, collaborations, or questions about my work.
        </p>
        <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
          <h3 className="text-sm font-semibold">Email</h3>
          <p className="mt-1 break-all text-sm">{email}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={`mailto:${email}`} className="btn btn-primary">Write an email</a>
            <button type="button" className="btn btn-outline" onClick={copyEmail}>Copy email</button>
          </div>
          <p role="status" className="mt-2 min-h-5 text-xs text-muted">{copyMessage}</p>
        </div>
        <a href={linkedin} className="btn btn-outline mt-3" target="_blank" rel="noreferrer">
          Connect on LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </dialog>
    </>
  );
}
