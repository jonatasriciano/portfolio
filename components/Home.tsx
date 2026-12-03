import { dicts } from "@/lib/i18n";
import {
  SITE_URL,
  clients,
  hasCv,
  hasHeadshot,
  person,
  stackGroups,
  stacks,
  type Lang,
} from "@/content/site";
import { LangSwitch } from "./LangSwitch";
import { Visualizer } from "./Visualizer";
import { RagDiagram, VizDiagram } from "./Diagrams";
import { CopyEmail } from "./CopyEmail";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="ml-1 inline h-3 w-3">
      <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function StackList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <p className="mt-4 font-mono text-[13px] leading-relaxed text-muted">
      <span className="sr-only">{label}: </span>
      {items.join(" · ")}
    </p>
  );
}

function Avatar({ name }: { name: string }) {
  if (hasHeadshot()) {
    return (
      <img src="/me.jpg" alt={name} width={72} height={72} className="h-14 w-14 shrink-0 rounded-full sm:h-[72px] sm:w-[72px] object-cover ring-2 ring-night-line" />
    );
  }
  return (
    <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-night-2 font-display text-2xl text-white ring-2 ring-night-line">
      JS
    </span>
  );
}

export function Home({ lang }: { lang: Lang }) {
  const t = dicts[lang];
  const decimal = lang === "pt" ? "," : ".";
  const cv = hasCv();
  const mail = `mailto:${person.email}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: lang === "en" ? "Senior Software Engineer" : "Engenheiro de Software Sênior",
    description: t.meta.description,
    url: lang === "en" ? `${SITE_URL}/` : `${SITE_URL}/pt`,
    email: `mailto:${person.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Calgary", addressRegion: "AB", addressCountry: "CA" },
    worksFor: { "@type": "Organization", name: person.employer.name, url: person.employer.url },
    sameAs: [person.linkedin, person.github],
    knowsLanguage: ["en", "pt-BR"],
    knowsAbout: ["Large language models", "Retrieval-augmented generation", "pgvector", "Computer vision", "Voice agents", "TypeScript", "Python", "PHP", "Node.js", "PostgreSQL", "Next.js", "Microservices", "AWS", "Docker", "RabbitMQ", "Legacy modernization", "Multi-tenant SaaS", "API integrations"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-night">
        {t.nav.skip}
      </a>

      {/* Header */}
      <header className="on-night sticky top-0 z-50 border-b border-night-line bg-night/95 text-white backdrop-blur">
        <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#top" className="font-display text-[1.35rem] whitespace-nowrap sm:text-2xl">
            Jonatas Silveira
          </a>
          <nav aria-label={t.nav.primary} className="hidden md:block">
            <ul className="flex gap-7 text-sm text-night-muted">
              {(["work", "experience", "stack", "contact"] as const).map((k) => (
                <li key={k}>
                  <a href={`#${k}`} className="transition-colors hover:text-white">
                    {t.nav[k]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch current={lang} label={t.nav.language} switchTo={t.nav.switchTo} />
            <a href={mail} className="inline-flex min-h-10 items-center rounded-md bg-mask-wall px-3 text-sm font-semibold whitespace-nowrap text-night transition-colors hover:bg-white sm:px-4">
              <span className="sm:hidden">{t.nav.emailShort}</span>
              <span className="hidden sm:inline">{t.nav.emailMe}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="on-night bg-night text-white">
          <div className={`${wrap} grid items-center gap-10 pt-8 pb-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-16 lg:pb-24`}>
            <div>
              <div className="flex items-center gap-4">
                <Avatar name={person.name} />
                <p className="font-mono text-[13px] leading-snug text-night-muted">{t.hero.role}</p>
              </div>
              <h1 className="mt-6 font-display text-[3.4rem] leading-[0.95] sm:mt-8 sm:text-7xl lg:text-8xl">{person.name}</h1>
              <p className="mt-4 max-w-[22ch] text-[1.6rem] leading-snug font-medium sm:mt-5 sm:text-3xl">{t.hero.headline}</p>
              <p className="prose-measure mt-4 leading-relaxed text-night-muted sm:mt-5 sm:text-lg">{t.hero.lede}</p>
              <p className="mt-4 flex items-start gap-2 text-sm text-night-muted">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-mask-wall">
                  <path fill="currentColor" d="M8 1a5 5 0 0 0-5 5c0 3.6 5 9 5 9s5-5.4 5-9a5 5 0 0 0-5-5Zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
                </svg>
                {t.hero.location}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={mail} className="inline-flex min-h-12 items-center rounded-md bg-mask-wall px-5 font-semibold text-night transition-colors hover:bg-white">
                  {t.hero.email}
                </a>
                <a href={person.linkedin} {...ext} className="inline-flex min-h-12 items-center rounded-md border border-night-line px-5 font-medium transition-colors hover:border-white">
                  {t.hero.linkedin}
                  <Arrow />
                </a>
                <a href={person.github} {...ext} className="inline-flex min-h-12 items-center rounded-md border border-night-line px-5 font-medium transition-colors hover:border-white">
                  {t.hero.github}
                  <Arrow />
                </a>
                {cv && (
                  <a href="/cv.pdf" download className="inline-flex min-h-12 items-center rounded-md border border-night-line px-5 font-medium transition-colors hover:border-white">
                    {t.hero.cv}
                  </a>
                )}
              </div>
            </div>
            <div className="mx-auto w-full max-w-[540px]">
              <Visualizer t={t.hero.viz} decimal={decimal} />
            </div>
          </div>
        </section>

        {/* Proof line */}
        <section aria-labelledby="proof-h" className="border-b border-line bg-surface">
          <h2 id="proof-h" className="sr-only">{t.proof.label}</h2>
          <dl className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4`}>
            {t.proof.items.map((p) => (
              <div key={p.value} className="border-l-2 border-accent pl-4">
                <dt className="font-display text-3xl leading-none text-ink sm:text-4xl">{p.value}</dt>
                <dd className="mt-2 text-sm leading-snug text-muted">{p.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Selected AI work */}
        <section id="work" aria-labelledby="work-h" className="py-20 sm:py-28">
          <div className={wrap}>
            <h2 id="work-h" className="font-display text-5xl sm:text-6xl">{t.work.title}</h2>
            <p className="prose-measure mt-4 text-lg text-muted">{t.work.intro}</p>

            {/* Platform */}
            <article className="mt-14 grid gap-8 border-t border-ink pt-8 md:grid-cols-[1fr_1.6fr] md:gap-12">
              <div>
                <h3 className="text-2xl font-semibold">{t.work.platform.name}</h3>
                <p className="mt-4 text-lg font-medium text-accent-ink">{t.work.platform.result}</p>
              </div>
              <div className="prose-measure">
                <Field label={t.work.labels.problem}>{t.work.platform.problem}</Field>
                <Field label={t.work.labels.built}>{t.work.platform.built}</Field>
                <StackList items={stacks.platform} label={t.work.labels.stack} />
              </div>
            </article>

            <Feature
              name={t.work.rag.name}
              metrics={t.work.rag.metrics}
              problem={t.work.rag.problem}
              built={t.work.rag.built}
              stack={stacks.rag}
              labels={t.work.labels}
              diagram={<RagDiagram t={t.work.rag.diagram} />}
            />
            <Feature
              name={t.work.visualizer.name}
              metrics={t.work.visualizer.metrics}
              problem={t.work.visualizer.problem}
              built={t.work.visualizer.built}
              stack={stacks.visualizer}
              labels={t.work.labels}
              diagram={<VizDiagram t={t.work.visualizer.diagram} swapTime={lang === "pt" ? "~0,15 s" : "~0.15 s"} />}
            />

            <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2">
              {t.work.more.map((p, i) => (
                <article key={p.name} className="border-t border-line pt-6">
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-3 text-muted"><span className="font-medium text-ink">{t.work.labels.problem}.</span> {p.problem}</p>
                  <p className="mt-2 text-muted"><span className="font-medium text-ink">{t.work.labels.built}.</span> {p.built}</p>
                  <p className="mt-2 font-medium text-accent-ink">{p.result}</p>
                  <StackList items={stacks.more[i]} label={t.work.labels.stack} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Client sites */}
        <section id="clients" aria-labelledby="clients-h" className="border-t border-line bg-surface py-20 sm:py-28">
          <div className={wrap}>
            <h2 id="clients-h" className="font-display text-5xl sm:text-6xl">{t.clients.title}</h2>
            <p className="prose-measure mt-4 text-lg text-muted">{t.clients.intro}</p>
            <ul className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2">
              {clients.map((c) => {
                const host = c.url.replace(/^https?:\/\/(www\.)?/, "");
                return (
                  <li key={c.id}>
                    <div className="relative pr-6 pb-6 sm:pr-8">
                      <div className="overflow-hidden rounded-lg border border-line bg-paper">
                        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-line" />
                          <span className="h-2.5 w-2.5 rounded-full bg-line" />
                          <span className="h-2.5 w-2.5 rounded-full bg-line" />
                          <span className="ml-2 truncate rounded bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">{host}</span>
                        </div>
                        <img src={`/work/${c.id}-desktop.webp`} alt={`${t.clients.desktopAlt} ${c.name}`} width={960} height={600} loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
                      </div>
                      <div className="absolute right-0 bottom-0 w-[24%] max-w-[120px] overflow-hidden rounded-[14px] border-[3px] border-ink bg-ink">
                        <img src={`/work/${c.id}-mobile.webp`} alt={`${t.clients.mobileAlt} ${c.name}`} width={390} height={844} loading="lazy" decoding="async" className="block aspect-[390/844] w-full rounded-[11px] object-cover object-top" />
                      </div>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">{c.name}</h3>
                    <p className="mt-1 text-muted">{t.clients.items[c.id]}</p>
                    <a href={c.url} {...ext} className="mt-2 inline-flex items-center font-medium text-accent-ink underline decoration-1 underline-offset-4 hover:decoration-2">
                      {t.clients.visit} {host}
                      <Arrow />
                      <span className="sr-only"> ({t.clients.opensNew})</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" aria-labelledby="exp-h" className="py-20 sm:py-28">
          <div className={wrap}>
            <h2 id="exp-h" className="font-display text-5xl sm:text-6xl">{t.experience.title}</h2>
            <ol className="mt-12">
              {t.experience.roles.map((r, i) => (
                <li key={r.company} className="grid gap-2 border-t border-line py-8 sm:grid-cols-[13rem_1fr] sm:gap-10">
                  <div className="flex items-baseline gap-3 sm:block">
                    <span aria-hidden="true" className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-mono text-sm text-muted sm:mt-2">{r.dates}</p>
                  </div>
                  <div className="prose-measure">
                    <h3 className="text-xl font-semibold">
                      {r.role}
                      <span className="font-normal text-muted"> · </span>
                      {r.url ? (
                        <a href={r.url} {...ext} className="underline decoration-1 underline-offset-4 hover:decoration-2">{r.company}</a>
                      ) : (
                        r.company
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{r.place}</p>
                    <p className="mt-3 text-muted">{r.about}</p>
                    <ul className="mt-4 list-disc space-y-1.5 pl-5 text-ink marker:text-line">
                      {r.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    {r.skills.length > 0 && (
                      <ul aria-label={t.work.labels.stack} className="mt-4 flex flex-wrap gap-1.5">
                        {r.skills.map((s) => (
                          <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">{s}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" aria-labelledby="stack-h" className="border-t border-line bg-surface py-20 sm:py-28">
          <div className={wrap}>
            <h2 id="stack-h" className="font-display text-5xl sm:text-6xl">{t.stack.title}</h2>
            <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {(Object.keys(stackGroups) as (keyof typeof stackGroups)[]).map((k) => (
                <div key={k}>
                  <dt className="text-lg font-semibold">{t.stack.groups[k]}</dt>
                  <dd className="prose-measure mt-2 leading-relaxed text-muted">{stackGroups[k]}</dd>
                </div>
              ))}
              <div>
                <dt className="text-lg font-semibold">{t.stack.practices.label}</dt>
                <dd className="prose-measure mt-2 leading-relaxed text-muted">{t.stack.practices.value}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-h" className="on-night bg-night py-20 text-white sm:py-28">
          <div className={wrap}>
            <h2 id="contact-h" className="font-display text-5xl sm:text-6xl">{t.contact.title}</h2>
            <p className="prose-measure mt-4 text-lg text-night-muted">{t.contact.lede}</p>
            <a href={mail} className="mt-10 inline-block font-display text-[clamp(1.6rem,7vw,4.5rem)] leading-tight break-all text-mask-wall underline decoration-1 underline-offset-8 hover:decoration-2 sm:break-normal">
              {person.email}
            </a>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CopyEmail email={person.email} label={t.contact.copy} done={t.contact.copied} />
              <a href={person.linkedin} {...ext} className="inline-flex min-h-11 items-center rounded-md border border-night-line px-4 text-sm font-medium transition-colors hover:border-white">
                LinkedIn
                <Arrow />
              </a>
              <a href={person.github} {...ext} className="inline-flex min-h-11 items-center rounded-md border border-night-line px-4 text-sm font-medium transition-colors hover:border-white">
                GitHub
                <Arrow />
              </a>
            </div>
            <p className="mt-8 text-night-muted">{t.contact.based}</p>
          </div>
        </section>
      </main>

      <footer className="on-night border-t border-night-line bg-night text-night-muted">
        <div className={`${wrap} flex flex-wrap justify-between gap-2 py-6 text-sm`}>
          <p>© {new Date().getFullYear()} {person.name}</p>
          <p>{t.footer.note}</p>
        </div>
      </footer>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h4 className="text-sm font-semibold text-ink">{label}</h4>
      <p className="mt-1 leading-relaxed text-muted">{children}</p>
    </div>
  );
}

type FeatureProps = {
  name: string;
  metrics: { value: string; text: string }[];
  problem: string;
  built: string;
  stack: readonly string[];
  labels: { problem: string; built: string; result: string; stack: string };
  diagram: React.ReactNode;
};

function Feature({ name, metrics, problem, built, stack, labels, diagram }: FeatureProps) {
  return (
    <article className="mt-16 rounded-2xl border border-line bg-surface p-6 sm:p-10">
      <h3 className="font-display text-4xl sm:text-5xl">{name}</h3>
      <dl aria-label={labels.result} className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
        {metrics.map((m) => (
          <div key={m.text}>
            <dt className="font-mono text-3xl font-medium text-accent-ink sm:text-4xl">{m.value}</dt>
            <dd className="mt-1 text-sm text-muted">{m.text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 rounded-xl bg-paper p-4 sm:p-6">{diagram}</div>
      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-12">
        <Field label={labels.problem}>{problem}</Field>
        <div>
          <Field label={labels.built}>{built}</Field>
          <StackList items={stack} label={labels.stack} />
        </div>
      </div>
    </article>
  );
}
