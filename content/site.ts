// Language-neutral facts: links, client list, stack items.
import fs from "node:fs";
import path from "node:path";

export const SITE_URL = "https://www.jonatassilveira.dev";

export const person = {
  name: "Jonatas Silveira",
  email: "jonatasricianotj@gmail.com",
  linkedin: "https://www.linkedin.com/in/jonatas-riciano-silveira",
  github: "https://github.com/jonatasriciano",
  employer: { name: "Fusion Media YYC", url: "https://fusionmediayyc.com" },
};

export type Lang = "en" | "pt";

export const paths: Record<Lang, string> = { en: "/", pt: "/pt" };
export const htmlLang: Record<Lang, string> = { en: "en", pt: "pt-BR" };

export const clients = [
  { id: "thfireplaces", name: "TH Fireplaces", url: "https://thfireplaces.ca" },
  { id: "bowest", name: "Bowest Appliances", url: "https://bowestappliances.ca" },
  { id: "kapstone", name: "Kapstone Masonry", url: "https://kapstonemasonry.ca" },
  { id: "shoreside", name: "Shoreside Maintenance", url: "https://shoreside.ca" },
  { id: "heirloom", name: "Heirloom Rug Cleaning", url: "https://www.arearugcleaning.com" },
  { id: "homebath", name: "Homebath Renovations", url: "https://homebath.ca" },
  { id: "clearview", name: "Clearview Cleaning", url: "https://clearviewcleaning.ca" },
  { id: "reglazing", name: "Bathtub Reglazing Calgary", url: "https://bathtubreglazingcalgary.ca" },
] as const;

export type ClientId = (typeof clients)[number]["id"];

export const stacks = {
  platform: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL + pgvector", "Supabase", "Docker", "Render", "Cloudflare"],
  rag: ["pgvector", "PostgreSQL full-text", "RRF", "LLM re-ranking", "Gemini embeddings", "SSE"],
  visualizer: ["PyTorch", "Mask2Former", "SAM 2 / SAM 3", "Grounding DINO", "CLIP", "FastAPI", "Django", "Vue", "Hugging Face"],
  more: [
    ["ElevenLabs", "HTTP/WebSocket proxy", "Twilio", "TypeScript"],
    ["TypeScript", "Express", "PostgreSQL", "pgvector", "Gemini", "OpenAI", "Zod", "Puppeteer"],
    ["Zoho CRM/CPQ", "QuickBooks", "Square", "UPS", "Google APIs", "pandas", "pdfplumber"],
    ["Claude Code", "MCP", "Playwright", "Vitest", "Docker", "CI"],
  ],
};

export const stackGroups = {
  ai: "LLMs (OpenAI, Gemini), embeddings, RAG, hybrid search, Reciprocal Rank Fusion, LLM re-ranking, pgvector, PyTorch, Hugging Face, Mask2Former, OneFormer, SAM 2 / SAM 3, Grounding DINO, CLIP, ElevenLabs agents, Claude Code, MCP",
  lang: "TypeScript, JavaScript, Node.js, Python, PHP, SQL, Next.js, React, Vue, Express, FastAPI, Django, Laravel, Yii2, Playwright, Vitest",
  data: "PostgreSQL, Oracle, Prisma, Supabase, Elasticsearch, RabbitMQ, Docker, AWS, Render, Cloudflare, Nginx, CI",
  integrations: "Zoho CRM/CPQ, QuickBooks, Square, UPS, Twilio, GA4, Search Console, Google Merchant Center, Google Shopping Content API, OpenAI product feeds, Short.io, Supabase Storage",
};

const pub = (f: string) => fs.existsSync(path.join(process.cwd(), "public", f));
export const hasCv = () => pub("cv.pdf");
export const hasHeadshot = () => pub("me.jpg");
