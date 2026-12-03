// Small inline SVG pipeline diagrams. Two layouts each: wide (>=640px) and tall.
import type { Dict } from "@/content/en";

type BoxProps = { x: number; y: number; w: number; h?: number; title: string; sub?: string; tone?: "accent" | "mask" };

function Box({ x, y, w, h = 46, title, sub, tone }: BoxProps) {
  const stroke = tone === "accent" ? "var(--color-accent)" : tone === "mask" ? "var(--color-mask-fire)" : "var(--color-line)";
  const fill = tone === "accent" ? "var(--color-accent)" : "var(--color-surface)";
  const text = tone === "accent" ? "#fff" : "var(--color-ink)";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize={14} fontWeight={600} fill={text}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize={11} fill={tone === "accent" ? "#dfe5ff" : "var(--color-muted)"} className="font-mono">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, m }: { d: string; m: string }) {
  return <path d={d} fill="none" stroke="var(--color-muted)" strokeWidth={1.5} markerEnd={`url(#arrow-${m})`} />;
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`arrow-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--color-muted)" />
      </marker>
    </defs>
  );
}

function Frame({ id, title, desc, viewBox, className, children }: { id: string; title: string; desc: string; viewBox: string; className: string; children: React.ReactNode }) {
  return (
    <svg viewBox={viewBox} role="img" aria-labelledby={`${id}-t ${id}-d`} className={`${className} h-auto w-full font-sans`}>
      <title id={`${id}-t`}>{title}</title>
      <desc id={`${id}-d`}>{desc}</desc>
      <Defs id={id} />
      {children}
    </svg>
  );
}

export function RagDiagram({ t }: { t: Dict["work"]["rag"]["diagram"] }) {
  return (
    <div>
      <Frame id="rag-w" title={t.title} desc={t.desc} viewBox="0 0 680 170" className="diagram-wide">
        <Box x={2} y={62} w={84} title={t.query} />
        <Arrow m="rag-w" d="M86,85 C104,85 104,40 124,40" />
        <Arrow m="rag-w" d="M86,85 C104,85 104,130 124,130" />
        <Box x={126} y={17} w={150} title={t.semantic} />
        <Box x={126} y={107} w={150} title={t.fulltext} />
        <Arrow m="rag-w" d="M276,40 C296,40 296,85 314,85" />
        <Arrow m="rag-w" d="M276,130 C296,130 296,85 314,85" />
        <Box x={316} y={62} w={104} title={t.rrf} />
        <Arrow m="rag-w" d="M420,85 L440,85" />
        <Box x={442} y={62} w={110} title={t.rerank} />
        <Arrow m="rag-w" d="M552,85 L566,85" />
        <Box x={568} y={56} w={110} h={58} title={t.answer} sub="SSE" tone="accent" />
        <text x={623} y={136} textAnchor="middle" fontSize={11} fill="var(--color-muted)" className="font-mono">{t.sse}</text>
      </Frame>
      <Frame id="rag-t" title={t.title} desc={t.desc} viewBox="0 0 320 430" className="diagram-tall">
        <Box x={110} y={2} w={100} title={t.query} />
        <Arrow m="rag-t" d="M160,48 C160,66 82,62 82,82" />
        <Arrow m="rag-t" d="M160,48 C160,66 238,62 238,82" />
        <Box x={4} y={84} w={152} title={t.semantic} />
        <Box x={164} y={84} w={152} title={t.fulltext} />
        <Arrow m="rag-t" d="M82,130 C82,150 160,146 160,166" />
        <Arrow m="rag-t" d="M238,130 C238,150 160,146 160,166" />
        <Box x={95} y={168} w={130} title={t.rrf} />
        <Arrow m="rag-t" d="M160,214 L160,240" />
        <Box x={95} y={242} w={130} title={t.rerank} />
        <Arrow m="rag-t" d="M160,288 L160,314" />
        <Box x={85} y={316} w={150} h={58} title={t.answer} sub="SSE" tone="accent" />
        <text x={160} y={400} textAnchor="middle" fontSize={11} fill="var(--color-muted)" className="font-mono">{t.sse}</text>
      </Frame>
    </div>
  );
}

export function VizDiagram({ t, swapTime }: { t: Dict["work"]["visualizer"]["diagram"]; swapTime: string }) {
  const nodes = [
    { title: t.photo },
    { title: t.segment, sub: t.models },
    { title: t.polygons },
    { title: t.render, sub: t.scale },
    { title: t.swap, sub: swapTime, tone: "accent" as const },
  ];
  const w = 124;
  const gap = 15;
  return (
    <div>
      <Frame id="viz-w" title={t.title} desc={t.desc} viewBox="0 0 680 92" className="diagram-wide">
        {nodes.map((n, i) => {
          const x = 2 + i * (w + gap);
          const width = i === 1 ? w + 14 : w;
          const shift = i > 1 ? 14 : 0;
          return (
            <g key={i}>
              <Box x={x + shift} y={17} w={i === 4 ? w - 14 : width} h={58} title={n.title} sub={n.sub} tone={n.tone} />
              {i < nodes.length - 1 && <Arrow m="viz-w" d={`M${x + shift + width},46 L${x + shift + width + gap - 2},46`} />}
            </g>
          );
        })}
      </Frame>
      <Frame id="viz-t" title={t.title} desc={t.desc} viewBox="0 0 320 380" className="diagram-tall">
        {nodes.map((n, i) => (
          <g key={i}>
            <Box x={40} y={2 + i * 76} w={240} h={56} title={n.title} sub={n.sub} tone={n.tone} />
            {i < nodes.length - 1 && <Arrow m="viz-t" d={`M160,${58 + i * 76} L160,${76 + i * 76}`} />}
          </g>
        ))}
      </Frame>
    </div>
  );
}
