/**
 * Generate Open Graph images (1200×630) for each language.
 * Opens the built site so the self-hosted fonts and CSS are loaded, swaps the
 * body for an OG card, and screenshots it into public/og-<lang>.jpg.
 *
 *   npm run build && npx serve out -l 3190 &
 *   npx tsx scripts/og.ts http://localhost:3190
 */
import { chromium } from "playwright";
import path from "node:path";
import { en } from "../content/en";
import { pt } from "../content/pt";

const base = process.argv[2] ?? "http://localhost:3190";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const [lang, d, route, proof] of [
    ["en", en, "/", ["20+ years", "12+ production sites", "RAG hit@5 100%", "~0.15 s swap"]],
    ["pt", pt, "/pt", ["20+ anos", "12+ sites em produção", "RAG hit@5 100%", "troca em ~0,15 s"]],
  ] as const) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.evaluate(
      ({ role, headline, proof, label }) => {
        document.body.innerHTML = `
        <div style="width:1200px;height:630px;display:flex;background:var(--color-night);color:#fff;overflow:hidden">
          <div style="flex:1;padding:64px 56px;display:flex;flex-direction:column;justify-content:space-between">
            <p class="font-mono" style="font-size:20px;color:var(--color-night-muted);margin:0">${role}</p>
            <div>
              <h1 class="font-display" style="font-size:104px;line-height:.95;margin:0">Jonatas Silveira</h1>
              <p style="font-size:36px;font-weight:500;line-height:1.2;margin:24px 0 0;max-width:15em">${headline}</p>
            </div>
            <p class="font-mono" style="font-size:17px;color:var(--color-mask-wall);margin:0">${proof.join("  ·  ")}</p>
          </div>
          <div style="width:400px;position:relative">
            <img src="/hero/room-after-860.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%">
            <span class="font-mono" style="position:absolute;left:28px;top:300px;background:var(--color-mask-fire);color:var(--color-night);padding:4px 8px;border-radius:4px;font-size:18px">${label}</span>
          </div>
        </div>`;
        document.body.style.margin = "0";
      },
      { role: d.hero.role, headline: d.hero.headline, proof: [...proof], label: lang === "pt" ? "lareira 0,94" : "fireplace 0.94" },
    );
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(process.cwd(), `public/og-${lang}.jpg`), type: "jpeg", quality: 86 });
    console.log(`✓ og-${lang}.jpg`);
  }
  await browser.close();
}

main();
