// English copy. Source of truth for the dictionary shape: pt.ts must match it
// key for key (see Dict below), so a missing or extra key fails the build.

export const en = {
  meta: {
    title: "Jonatas Silveira · Senior Software Engineer, AI Engineering",
    description:
      "Senior Software Engineer in Calgary. 20+ years and thousands of websites shipped. Now building LLM, RAG, computer vision and voice-agent features that run in production.",
    ogAlt: "Jonatas Silveira, Senior Software Engineer focused on AI engineering",
    ogLocale: "en_CA",
  },
  nav: {
    skip: "Skip to content",
    primary: "Primary",
    work: "Work",
    experience: "Experience",
    stack: "Stack",
    contact: "Contact",
    emailMe: "Email me",
    emailShort: "Email",
    language: "Language",
    switchTo: "Ver em português",
  },
  hero: {
    role: "Senior Software Engineer · AI Engineering · Integrations",
    headline: "I build AI products that run in production.",
    lede: "20+ years in software and thousands of websites shipped, mostly backend. Today I build LLM, retrieval, vision and voice features on a multi-tenant platform I architected.",
    location: "Calgary, Alberta. Open to roles in Calgary or remote across Canada.",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Download CV",
    viz: {
      figureLabel:
        "AI room visualizer demo: segmentation masks find the wall, fireplace and floor in a room photo, then a new stone product is rendered onto the fireplace.",
      caption: "My AI room visualizer: segment the room, then swap the stone.",
      toggleLabel: "Compare stone",
      before: "Original",
      after: "New stone",
      masks: { wall: "wall", fireplace: "fireplace", floor: "floor" },
      swap: "stone swapped",
    },
  },
  proof: {
    label: "Key facts",
    items: [
      { value: "20+ years", text: "in software, mostly backend" },
      { value: "1,000s", text: "of websites shipped over my career" },
      { value: "hit@5 100%", text: "and MRR 0.96 in offline eval of my RAG search" },
      { value: "~0.15 s", text: "product swap in the AI room visualizer" },
    ],
  },
  work: {
    title: "Selected AI work",
    intro:
      "Production systems, not demos. Two get the most room: search and vision.",
    labels: {
      problem: "Problem",
      built: "What I built",
      result: "Result",
      stack: "Stack",
    },
    platform: {
      name: "Multi-tenant AI content platform",
      problem:
        "Many client businesses, each with its own catalogue, content, SEO and campaigns, run by a small team.",
      built:
        "A headless CMS and admin with RBAC, a multi-tenant data model, catalogue and commerce, SEO, analytics, SMS and email campaigns, and scoped API keys. Built-in AI: rich-text-aware translation, SEO generation, LLM spam classification, AI SMS copy and blog review generation. AI commerce feeds for ChatGPT shopping (OpenAI product feed spec) and Google Merchant Center, with GTIN validation and category resolution.",
      result:
        "Powers 12+ production websites: ecommerce, home services, events and photo archives.",
    },
    rag: {
      name: "RAG site search with cited answers",
      problem:
        "Visitors want answers from a site's own content, not a list of links.",
      built:
        "Hybrid retrieval: pgvector semantic search and PostgreSQL full-text, fused with Reciprocal Rank Fusion, then re-ranked by an LLM. Cited answers stream back over one SSE endpoint. Gemini embeddings, with a cache for query embeddings.",
      metrics: [
        { value: "100%", text: "hit@5, offline eval" },
        { value: "0.96", text: "MRR, offline eval" },
        { value: "~250 ms", text: "to results" },
        { value: "~45 ms", text: "when cached" },
      ],
      diagram: {
        title: "RAG search pipeline",
        desc: "A query runs through semantic and full-text search in parallel. Results are fused with Reciprocal Rank Fusion, re-ranked by an LLM, and returned as a streamed, cited answer.",
        query: "Query",
        semantic: "pgvector semantic",
        fulltext: "Postgres full-text",
        rrf: "RRF fusion",
        rerank: "LLM re-rank",
        answer: "Cited answer",
        sse: "streamed over SSE",
      },
    },
    visualizer: {
      name: "AI room visualizer",
      problem:
        "Shoppers find it hard to picture a stone product in their own room.",
      built:
        "Upload a room photo, pick a surface, and see the stone applied at real product scale. Segmentation finds walls, fireplaces, floors and columns as polygons with holes, using Mask2Former, SAM 2 / SAM 3, Grounding DINO and CLIP. Photoreal rendering runs server-side. I benchmarked OneFormer, DINOv3, open-vocabulary models and Gemini before choosing.",
      metrics: [
        { value: "~0.15 s", text: "to swap a product" },
        { value: "1:1", text: "physical product scale" },
      ],
      diagram: {
        title: "Room visualizer pipeline",
        desc: "A room photo is segmented into surfaces, turned into polygons with holes, and rendered server-side with the chosen stone at physical scale. Swapping products takes about 0.15 seconds.",
        photo: "Room photo",
        segment: "Segmentation",
        models: "Mask2Former · SAM · DINO · CLIP",
        polygons: "Polygons with holes",
        render: "Server render",
        scale: "at product scale",
        swap: "Swap",
      },
    },
    more: [
      {
        name: "Conversational voice agents",
        problem:
          "Visitors want to ask about products and prices by voice and get live answers.",
        built:
          "ElevenLabs agents embedded on client sites through a secure HTTP/WebSocket proxy. Agent tools call the platform's own APIs for live catalogue and pricing. Transcripts, audio and analytics land in the admin. Twilio handles SMS.",
        result: "Voice answers grounded in live catalogue data, reviewed in one admin.",
      },
      {
        name: "Permit intelligence RAG",
        problem:
          "A city's building-permit open data is public, but hard to turn into business insight.",
        built:
          "Natural-language chat over the permit data that answers with tables, charts and CSV. pgvector with Gemini and OpenAI, scheduled ingestion, contact discovery and outreach campaigns.",
        result: "Open permit data you can query in plain language and export.",
      },
      {
        name: "Business integrations",
        problem:
          "Quotes, invoices, payments, shipping and analytics lived in separate tools.",
        built:
          "A Zoho CRM/CPQ to QuickBooks bridge. Square, UPS, GA4, Search Console, Google Shopping Content API, Twilio, Short.io and Supabase Storage. PDF and spreadsheet price lists extracted into normalized catalogues with pandas and pdfplumber.",
        result: "CRM, accounting, payments, shipping and analytics wired into one platform.",
      },
      {
        name: "AI-assisted engineering",
        problem: "Ship fast across many codebases without breaking production.",
        built:
          "Daily work with Claude Code, multi-agent workflows and custom MCP servers, backed by Playwright E2E, Vitest, Docker and CI.",
        result: "AI speed, held in check by tests and CI.",
      },
    ],
  },
  clients: {
    title: "Shipped for clients",
    intro:
      "A few recent live sites, all built on my multi-tenant platform.",
    visit: "Visit",
    opensNew: "opens in a new tab",
    desktopAlt: "Desktop screenshot of",
    mobileAlt: "Mobile screenshot of",
    items: {
      thfireplaces: "Fireplace store with an online catalogue.",
      bowest: "Appliance store with a full online catalogue.",
      kapstone: "Stone veneer installer with a project gallery.",
      shoreside: "Window cleaning with online quotes.",
      heirloom: "Rug cleaning with instant quotes and a cost calculator.",
      homebath: "Bathroom renovations with a project gallery.",
      clearview: "Exterior cleaning with before and after sliders.",
      reglazing: "Bathtub reglazing with photo quotes.",
    },
  },
  experience: {
    title: "Experience",
    present: "present",
    roles: [
      {
        company: "Fusion Media YYC",
        url: "https://fusionmediayyc.com",
        about: "Calgary digital agency that builds websites and software for local businesses.",
        role: "Software Developer",
        place: "Calgary, AB",
        dates: "Feb 2025 – present",
        points: [
          "Architected a multi-tenant headless CMS (SaaS) and the Next.js sites it powers, in a TypeScript monorepo with a shared site kit.",
          "Shipped generative AI to production: RAG search, LLM content tools, voice agents, AI commerce feeds and a computer-vision room visualizer.",
          "Built API integrations for CRM, accounting, payments, shipping and analytics: Zoho, QuickBooks, Square, UPS and GA4.",
          "Own the whole cycle: design, build, test (Playwright, Vitest), CI and deploy (Docker, Render, Cloudflare).",
        ],
        skills: ["TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "pgvector", "LLMs", "RAG", "PyTorch", "Docker"],
      },
      {
        company: "Dura Software",
        url: "https://dura.software",
        about: "San Antonio, Texas company that buys and runs B2B software businesses for the long term.",
        role: "Senior Software Developer",
        place: "Remote (USA)",
        dates: "Dec 2023 – Aug 2024",
        points: [
          "Split a monolith into containerized microservices with Docker and RabbitMQ messaging.",
          "Led a cloud migration to AWS that cut monthly infrastructure costs by about 30%.",
          "Modernized a legacy Classic ASP app to PHP and Laravel.",
          "Built cross-platform iOS and Android apps with Cordova and React Native.",
        ],
        skills: ["AWS", "Docker", "RabbitMQ", "Microservices", "PHP", "Laravel", "React Native", "Cordova"],
      },
      {
        company: "PROMAD (formerly GRUPO API)",
        url: "https://promad.adv.br",
        about: "Brazilian legal-tech company. Its SaaS, INTEGRA, helps law firms manage cases and track court notices; it also builds websites for lawyers.",
        role: "Senior Software Developer",
        place: "Brazil · remote from 2016",
        dates: "May 2012 – Dec 2023",
        points: [
          "11+ years: Full Stack Developer (2012–2016), then Senior Software Developer (2016–2023).",
          "Led the database migration from Oracle to PostgreSQL.",
          "Built data-capture robots (scraping and automation) in Node.js and PostgreSQL.",
          "Moved the team to agile, with Scrum and Kanban.",
          "Built full-stack web features in PHP, Yii2, Classic ASP and jQuery.",
          "Tuned Nginx and Elasticsearch for speed.",
        ],
        skills: ["Node.js", "PHP", "Yii2", "PostgreSQL", "Oracle", "Elasticsearch", "Nginx", "Scrum"],
      },
      {
        company: "DBServer, WBI On Life, Brivia",
        url: "",
        about: "Where I started. DBServer is a Porto Alegre software house (since 1993) that builds custom enterprise systems. WBI On Life is today the Instituto da Transformação Digital. Brivia is a digital agency, today a tech and marketing group.",
        role: "Software Developer",
        place: "Brazil",
        dates: "2007 – 2012",
        points: ["Early years building websites and web software at agencies and a software house."],
        skills: [],
      },
    ],
  },
  stack: {
    title: "Stack",
    groups: {
      ai: "AI & ML",
      lang: "Languages & frameworks",
      data: "Data & cloud",
      integrations: "Integrations",
    },
    practices: {
      label: "Practices",
      value: "Multi-tenant SaaS, REST APIs, microservices, message queues, legacy modernization, database migration, cloud cost cutting, scraping and automation, E2E testing, CI, Scrum, Kanban",
    },
  },
  contact: {
    title: "Let's talk",
    lede: "Hiring a senior or AI engineer? Email is the fastest way to reach me.",
    based: "Based in Calgary, AB",
    copy: "Copy email",
    copied: "Copied",
  },
  footer: {
    note: "Built with Next.js and TypeScript. Statically exported.",
  },
  notFound: {
    title: "Page not found",
    back: "Back to home",
  },
};

export type Dict = typeof en;
