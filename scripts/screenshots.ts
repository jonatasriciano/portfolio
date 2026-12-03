/**
 * Capture desktop (1440×900) and mobile (390×844) screenshots of each client
 * site, dismiss cookie banners, and save optimized WebP to public/work/.
 *
 *   npx tsx scripts/screenshots.ts            # all sites
 *   npx tsx scripts/screenshots.ts kapstone   # one site by id
 */
import { chromium, devices, type Page } from "playwright";
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const SITES = [
  { id: "thfireplaces", url: "https://thfireplaces.ca" },
  { id: "bowest", url: "https://bowestappliances.ca" },
  { id: "kapstone", url: "https://kapstonemasonry.ca" },
  { id: "shoreside", url: "https://shoreside.ca" },
  { id: "heirloom", url: "https://www.arearugcleaning.com" },
  { id: "homebath", url: "https://homebath.ca" },
  { id: "clearview", url: "https://clearviewcleaning.ca" },
  { id: "reglazing", url: "https://bathtubreglazingcalgary.ca" },
];

const OUT = path.join(process.cwd(), "public/work");
const CONSENT = /^(accept( all)?|allow( all)?|agree|i agree|got it|ok(ay)?|accept cookies|accept all cookies)$/i;

async function dismissBanners(page: Page) {
  for (let i = 0; i < 2; i++) {
    const buttons = page.locator("button, a[role=button], [role=button]");
    const n = await buttons.count();
    for (let j = 0; j < n; j++) {
      const b = buttons.nth(j);
      const text = ((await b.innerText().catch(() => "")) || "").trim();
      if (CONSENT.test(text) && (await b.isVisible().catch(() => false))) {
        await b.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(400);
      }
    }
  }
}

async function settle(page: Page, url: string) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
  await dismissBanners(page);
  // Chat widgets and popups cover the page; hide them for a clean capture.
  await page.addStyleTag({
    content: `[id*="chat" i]:not(html, body), [class*="chat" i]:not(html, body), elevenlabs-convai,
      iframe[title*="chat" i], [class*="intercom" i], [id*="tawk" i] { display: none !important; }`,
  });
  // Let hero images and entrance animations finish.
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollTo(0, 0));
  // Pause hero sliders so the shot never lands mid-crossfade.
  const pause = page.getByRole("button", { name: /pause/i }).first();
  if (await pause.isVisible().catch(() => false)) await pause.click({ timeout: 2000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);
  // Third-party widgets injected as anonymous fixed layers (e.g. live chat).
  await page.evaluate(() => {
    for (const el of Array.from(document.querySelectorAll<HTMLElement>("body *"))) {
      const s = getComputedStyle(el);
      if (s.position === "fixed" && Number(s.zIndex) >= 99999) el.style.setProperty("display", "none", "important");
    }
  });
}

async function main() {
  const only = process.argv[2];
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const mobile = await browser.newContext({ ...devices["iPhone 13"], viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });

  for (const site of SITES.filter((s) => !only || s.id === only)) {
    for (const [kind, ctx, width] of [
      ["desktop", desktop, 960],
      ["mobile", mobile, 390],
    ] as const) {
      const page = await ctx.newPage();
      try {
        await settle(page, site.url);
        const png = await page.screenshot({ type: "png" });
        const file = path.join(OUT, `${site.id}-${kind}.webp`);
        await sharp(png).resize({ width }).webp({ quality: 72, effort: 6 }).toFile(file);
        console.log(`✓ ${site.id} ${kind}`);
      } catch (err) {
        console.error(`✗ ${site.id} ${kind}:`, (err as Error).message);
        process.exitCode = 1;
      } finally {
        await page.close();
      }
    }
  }
  await browser.close();
}

main();
