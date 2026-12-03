"use client";

import { useEffect, useState } from "react";

type Props = {
  current: "en" | "pt";
  label: string;
  switchTo: string;
};

const KEY = "lang";
const BOT = /bot|crawl|spider|slurp|lighthouse|headless|preview/i;
const SECTIONS = ["work", "clients", "experience", "stack", "contact"];

function save(lang: string) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* storage blocked: the switch still works, it just isn't remembered */
  }
}

function currentHash(els: HTMLElement[]) {
  const y = window.innerHeight * 0.35;
  let id = "";
  for (const el of els) if (el.getBoundingClientRect().top <= y) id = el.id;
  return id ? `#${id}` : "";
}

export function LangSwitch({ current, label, switchTo }: Props) {
  const [hash, setHash] = useState("");

  useEffect(() => {
    // Returning visitor who chose Portuguese lands on /: send them to /pt.
    // Only an explicit saved choice triggers this, and never for crawlers.
    try {
      if (
        current === "en" &&
        localStorage.getItem(KEY) === "pt" &&
        !BOT.test(navigator.userAgent) &&
        !navigator.webdriver
      ) {
        window.location.replace("/pt" + window.location.hash);
        return;
      }
    } catch {
      /* ignore */
    }

    // Track the section in view so switching language keeps your place.
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const update = () => setHash(currentHash(els));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [current]);

  const item = (lang: "en" | "pt", text: string, hrefLang: string, title?: string) => {
    const active = lang === current;
    const base = lang === "en" ? "/" : "/pt";
    return (
      <a
        href={base + hash}
        hrefLang={hrefLang}
        lang={hrefLang}
        title={title}
        aria-current={active ? "true" : undefined}
        onClick={(e) => {
          save(lang);
          // Re-read the section at click time (smooth scroll may still be moving).
          const els = SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
          e.currentTarget.href = base + currentHash(els);
        }}
        className={
          "rounded px-2 py-1 font-mono text-xs tracking-wide transition-colors " +
          (active
            ? "bg-white text-night"
            : "text-night-muted hover:text-white")
        }
      >
        {text}
      </a>
    );
  };

  return (
    <nav aria-label={label} className="flex items-center rounded-md border border-night-line p-0.5">
      {item("en", "EN", "en", current === "pt" ? switchTo : undefined)}
      {item("pt", "PT", "pt-BR", current === "en" ? switchTo : undefined)}
    </nav>
  );
}
