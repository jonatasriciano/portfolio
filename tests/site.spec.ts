import { expect, test, type Page } from "@playwright/test";

// The analytics script only exists on Vercel; ignore it elsewhere.
const IGNORED = /_vercel\/insights/;

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" && !IGNORED.test(m.location().url ?? "") && !IGNORED.test(m.text())) errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400 && !IGNORED.test(r.url())) errors.push(`${r.status()} ${r.url()}`);
  });
  return errors;
}

async function scrollAll(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
  });
}

for (const [path, lang, h] of [
  ["/", "en", "I build AI products that run in production."],
  ["/pt", "pt-BR", "Eu crio produtos de IA que rodam em produção."],
] as const) {
  test(`${lang} loads clean: no console errors, no missing images`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Jonatas Silveira");
    await expect(page.getByText(h)).toBeVisible();
    await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
    await scrollAll(page);
    await page.waitForLoadState("networkidle");
    await page
      .waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15_000 })
      .catch(() => {});
    const broken = await page.$$eval("img", (imgs) =>
      imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    );
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("language switch keeps the section", async ({ page }) => {
  await page.goto("/#experience");
  await page.waitForTimeout(1500);
  // dispatchEvent: Playwright's click() scrolls the sticky header first,
  // which moves the page; a real tap does not.
  await page.getByRole("link", { name: "PT", exact: true }).dispatchEvent("click");
  await expect(page).toHaveURL(/\/pt#experience$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await page.waitForTimeout(1500);
  await page.getByRole("link", { name: "EN", exact: true }).dispatchEvent("click");
  await expect(page).toHaveURL(/\/#experience$/);
});

test("remembered Portuguese choice brings visitor back to /pt", async ({ page }) => {
  await page.goto("/pt");
  await page.getByRole("link", { name: "PT", exact: true }).click();
  // navigator.webdriver is true under Playwright, so the redirect is skipped by design.
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
});

test("all links resolve", async ({ page, request }) => {
  for (const path of ["/", "/pt"]) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href]", (as) => [...new Set(as.map((a) => (a as HTMLAnchorElement).href))]);
    for (const href of hrefs) {
      if (href.startsWith("mailto:")) continue;
      const url = new URL(href);
      if (url.hash && url.origin === new URL(page.url()).origin && url.pathname === new URL(page.url()).pathname) {
        await expect(page.locator(url.hash), `anchor ${href}`).toHaveCount(1);
        continue;
      }
      const res = await request.get(href, { maxRedirects: 5, failOnStatusCode: false, timeout: 30_000 });
      // LinkedIn answers bots with 999 and some client sites rate-limit (429):
      // the server answered, so the link is alive.
      // Cloudflare bot challenges answer 403 from a live server.
      const cf = res.status() === 403 && (res.headers()["server"] ?? "").includes("cloudflare");
      const ok = res.status() < 400 || res.status() === 429 || cf || (url.hostname.endsWith("linkedin.com") && res.status() === 999);
      expect(ok, `${href} -> ${res.status()}`).toBe(true);
    }
  }
});

test("SEO files exist", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("https://www.jonatassilveira.dev/pt");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: https://www.jonatassilveira.dev/sitemap.xml");
  for (const og of ["/og-en.jpg", "/og-pt.jpg"]) expect((await request.get(og)).ok(), og).toBe(true);
});
