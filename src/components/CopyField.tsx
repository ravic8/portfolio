import React from "react";

export default function CopyField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [copied, setCopied] = React.useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable — the value stays visible and selectable */
    }
  }

  return (
    <div className="rounded-lg border border-line bg-raised px-3 py-2.5">
      <div className="text-2xs uppercase tracking-wider text-faint">{label}</div>
      <div className="mt-1 flex items-center justify-between gap-3">
        <code className="min-w-0 truncate font-mono text-sm text-ink">
          {value}
        </code>
        <button
          onClick={onCopy}
          className="shrink-0 font-mono text-2xs text-muted transition hover:text-accent"
          aria-label={`Copy ${label}`}
        >
          {copied ? "copied ✓" : "copy"}
        </button>
      </div>
    </div>
  );
}
