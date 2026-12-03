"use client";

import { useState } from "react";

export function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked: the mailto link is still there */
        }
      }}
      className="min-h-11 rounded-md border border-night-line px-4 text-sm font-medium text-white transition-colors hover:border-white"
    >
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
