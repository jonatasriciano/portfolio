"use client";

import { useState } from "react";
import masks from "@/content/masks.json";

type Labels = {
  figureLabel: string;
  caption: string;
  toggleLabel: string;
  before: string;
  after: string;
  masks: { wall: string; fireplace: string; floor: string };
  swap: string;
};

const COLORS: Record<string, string> = {
  wall: "var(--color-mask-wall)",
  fireplace: "var(--color-mask-fire)",
  floor: "var(--color-mask-floor)",
};

const ringPath = (rings: number[][][]) =>
  rings.map((r) => "M" + r.map((p) => p.join(",")).join("L") + "Z").join("");

export function Visualizer({ t, decimal }: { t: Labels; decimal: "." | "," }) {
  const [view, setView] = useState<"before" | "after">("after");
  const [touched, setTouched] = useState(false);
  const { width: W, height: H } = masks;
  const fmt = (n: number) => n.toFixed(2).replace(".", decimal);

  const choose = (v: "before" | "after") => {
    setTouched(true);
    setView(v);
  };

  return (
    <figure aria-label={t.figureLabel} className="m-0">
      <div
        className={"viz relative overflow-hidden rounded-xl bg-night-2 ring-1 ring-night-line" + (touched ? " viz-touched" : "")}
        data-view={view}
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        <img
          src="/hero/room-before-860.webp"
          srcSet="/hero/room-before-560.webp 560w, /hero/room-before-860.webp 860w"
          sizes="(min-width: 1024px) 520px, 92vw"
          width={W}
          height={H}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src="/hero/room-after-860.webp"
          srcSet="/hero/room-after-560.webp 560w, /hero/room-after-860.webp 860w"
          sizes="(min-width: 1024px) 520px, 92vw"
          width={W}
          height={H}
          alt=""
          decoding="async"
          className="viz-after absolute inset-0 h-full w-full object-cover"
        />
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          {masks.masks.map((m, i) => (
            <g key={m.id}>
              <path
                d={ringPath(m.rings)}
                fillRule="evenodd"
                fill={COLORS[m.id]}
                className={`mask-fill mask-fill--${m.id}`}
                style={{ animationDelay: `${0.2 + i * 0.15}s` }}
              />
              <path
                d={ringPath(m.rings)}
                pathLength={1}
                stroke={COLORS[m.id]}
                className="mask-line"
                style={{ animationDelay: `${0.25 + i * 0.3}s` }}
              />
            </g>
          ))}
        </svg>
        {masks.masks.map((m, i) => (
          <span
            key={m.id}
            aria-hidden="true"
            className={(m.label[0] < 15 ? "" : "-translate-x-1/2 ") + "viz-label absolute rounded px-1.5 py-0.5 font-mono text-[11px] leading-tight font-medium text-night shadow-sm sm:text-xs"}
            style={{
              left: `${m.label[0]}%`,
              top: `${m.label[1]}%`,
              background: COLORS[m.id],
              animationDelay: `${0.9 + i * 0.3}s`,
            }}
          >
            {t.masks[m.id as keyof Labels["masks"]]} {fmt(m.score)}
          </span>
        ))}
        <span
          aria-hidden="true"
          className="viz-chip absolute right-3 bottom-3 rounded-md bg-night/85 px-2 py-1 font-mono text-[11px] text-white backdrop-blur sm:text-xs"
        >
          {t.swap} · {decimal === "," ? "0,15" : "0.15"} s
        </span>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-night-muted">
        <span>{t.caption}</span>
        <span role="group" aria-label={t.toggleLabel} className="inline-flex rounded-md border border-night-line p-0.5">
          {(["before", "after"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => choose(v)}
              className={
                "min-h-8 rounded px-2.5 text-xs font-medium transition-colors " +
                (view === v ? "bg-white text-night" : "text-night-muted hover:text-white")
              }
            >
              {t[v]}
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
