import type { Dict } from "./en";

// Português do Brasil. O tipo Dict obriga as mesmas chaves do inglês:
// faltou ou sobrou chave, o build quebra.

export const pt: Dict = {
  meta: {
    title: "Jonatas Silveira · Engenheiro de Software Sênior, Engenharia de IA",
    description:
      "Engenheiro de Software Sênior em Calgary. Mais de 20 anos e milhares de sites entregues. Hoje, recursos de LLM, RAG, visão computacional e agentes de voz rodando em produção.",
    ogAlt: "Jonatas Silveira, Engenheiro de Software Sênior com foco em engenharia de IA",
    ogLocale: "pt_BR",
  },
  nav: {
    skip: "Pular para o conteúdo",
    primary: "Principal",
    work: "Projetos",
    experience: "Experiência",
    stack: "Stack",
    contact: "Contato",
    emailMe: "Me mande um e-mail",
    emailShort: "E-mail",
    language: "Idioma",
    switchTo: "View in English",
  },
  hero: {
    role: "Engenheiro de Software Sênior · Engenharia de IA · Integrações",
    headline: "Eu crio produtos de IA que rodam em produção.",
    lede: "Mais de 20 anos em software e milhares de sites entregues, quase sempre no back-end. Hoje crio recursos de LLM, busca, visão computacional e voz numa plataforma multi-tenant que eu projetei.",
    location: "Calgary, Alberta. Aberto a vagas em Calgary ou remotas no Canadá.",
    email: "E-mail",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Baixar currículo",
    viz: {
      figureLabel:
        "Demonstração do visualizador de ambientes com IA: máscaras de segmentação encontram a parede, a lareira e o piso numa foto, e uma nova pedra é aplicada na lareira.",
      caption: "Meu visualizador com IA: segmenta o ambiente e troca a pedra.",
      toggleLabel: "Comparar pedra",
      before: "Original",
      after: "Pedra nova",
      masks: { wall: "parede", fireplace: "lareira", floor: "piso" },
      swap: "pedra trocada",
    },
  },
  proof: {
    label: "Números principais",
    items: [
      { value: "20+ anos", text: "em software, quase sempre back-end" },
      { value: "milhares", text: "de sites entregues na carreira" },
      { value: "hit@5 100%", text: "e MRR 0,96 na avaliação offline da minha busca RAG" },
      { value: "~0,15 s", text: "para trocar o produto no visualizador com IA" },
    ],
  },
  work: {
    title: "Projetos de IA em destaque",
    intro:
      "Sistemas em produção, não protótipos. Dois ganham mais espaço: busca e visão computacional.",
    labels: {
      problem: "Problema",
      built: "O que eu fiz",
      result: "Resultado",
      stack: "Stack",
    },
    platform: {
      name: "Plataforma de conteúdo multi-tenant com IA",
      problem:
        "Muitas empresas clientes, cada uma com seu catálogo, conteúdo, SEO e campanhas, tocadas por uma equipe pequena.",
      built:
        "Um CMS headless com painel administrativo, RBAC, modelo de dados multi-tenant, catálogo e e-commerce, SEO, analytics, campanhas de SMS e e-mail e chaves de API com escopo. IA embutida: tradução que respeita rich text, geração de SEO, classificação de spam com LLM, textos de SMS e geração de resenhas para o blog. Feeds de produtos para compras no ChatGPT (especificação de feed da OpenAI) e para o Google Merchant Center, com validação de GTIN e definição de categoria.",
      result:
        "Sustenta mais de 12 sites em produção: e-commerce, serviços residenciais, eventos e acervos de fotos.",
    },
    rag: {
      name: "Busca RAG com respostas citadas",
      problem:
        "O visitante quer uma resposta tirada do conteúdo do site, não uma lista de links.",
      built:
        "Recuperação híbrida: busca semântica com pgvector e full-text do PostgreSQL, combinadas com Reciprocal Rank Fusion e reordenadas por um LLM. A resposta, com as fontes citadas, chega em streaming por um único endpoint SSE. Embeddings do Gemini, com cache dos embeddings de consulta.",
      metrics: [
        { value: "100%", text: "hit@5, avaliação offline" },
        { value: "0,96", text: "MRR, avaliação offline" },
        { value: "~250 ms", text: "até os resultados" },
        { value: "~45 ms", text: "com cache" },
      ],
      diagram: {
        title: "Pipeline da busca RAG",
        desc: "A consulta passa pela busca semântica e pela full-text em paralelo. Os resultados são combinados com Reciprocal Rank Fusion, reordenados por um LLM e devolvidos como resposta citada em streaming.",
        query: "Consulta",
        semantic: "Semântica pgvector",
        fulltext: "Full-text Postgres",
        rrf: "Fusão RRF",
        rerank: "Re-rank com LLM",
        answer: "Resposta citada",
        sse: "em streaming via SSE",
      },
    },
    visualizer: {
      name: "Visualizador de ambientes com IA",
      problem:
        "É difícil imaginar como uma pedra vai ficar no seu próprio ambiente.",
      built:
        "O cliente envia a foto do ambiente, escolhe a superfície e vê a pedra aplicada na escala real do produto. A segmentação encontra paredes, lareiras, pisos e colunas como polígonos com furos, usando Mask2Former, SAM 2 / SAM 3, Grounding DINO e CLIP. A renderização fotorrealista roda no servidor. Antes de escolher, comparei OneFormer, DINOv3, modelos de vocabulário aberto e o Gemini.",
      metrics: [
        { value: "~0,15 s", text: "para trocar o produto" },
        { value: "1:1", text: "escala física do produto" },
      ],
      diagram: {
        title: "Pipeline do visualizador de ambientes",
        desc: "A foto do ambiente é segmentada em superfícies, convertida em polígonos com furos e renderizada no servidor com a pedra escolhida em escala real. Trocar o produto leva cerca de 0,15 segundo.",
        photo: "Foto do ambiente",
        segment: "Segmentação",
        models: "Mask2Former · SAM · DINO · CLIP",
        polygons: "Polígonos com furos",
        render: "Render no servidor",
        scale: "na escala do produto",
        swap: "Troca",
      },
    },
    more: [
      {
        name: "Agentes de voz conversacionais",
        problem:
          "O visitante quer perguntar por voz sobre produtos e preços e ouvir a resposta na hora.",
        built:
          "Agentes da ElevenLabs embutidos nos sites dos clientes por meio de um proxy HTTP/WebSocket seguro. As ferramentas do agente chamam as APIs da própria plataforma para consultar catálogo e preços ao vivo. Transcrições, áudio e métricas ficam no painel. O SMS sai pelo Twilio.",
        result: "Respostas por voz baseadas no catálogo ao vivo, revisadas num só painel.",
      },
      {
        name: "RAG de alvarás de obra",
        problem:
          "Os dados abertos de alvarás de construção de uma cidade são públicos, mas difíceis de transformar em informação de negócio.",
        built:
          "Um chat em linguagem natural sobre os alvarás que responde com tabelas, gráficos e CSV. pgvector com Gemini e OpenAI, ingestão agendada, busca de contatos e campanhas de prospecção.",
        result: "Dados abertos de alvarás que você consulta em português claro e exporta.",
      },
      {
        name: "Integrações de negócio",
        problem:
          "Orçamentos, faturas, pagamentos, frete e analytics ficavam em ferramentas separadas.",
        built:
          "Uma ponte do Zoho CRM/CPQ para o QuickBooks. Square, UPS, GA4, Search Console, Google Shopping Content API, Twilio, Short.io e Supabase Storage. Tabelas de preço em PDF e planilha extraídas para catálogos normalizados com pandas e pdfplumber.",
        result: "CRM, financeiro, pagamentos, frete e analytics ligados a uma só plataforma.",
      },
      {
        name: "Engenharia assistida por IA",
        problem: "Entregar rápido em muitos repositórios sem quebrar a produção.",
        built:
          "Uso diário do Claude Code, fluxos com vários agentes e servidores MCP próprios, sempre com testes E2E em Playwright, Vitest, Docker e CI.",
        result: "A velocidade da IA, sob controle de testes e CI.",
      },
    ],
  },
  clients: {
    title: "Sites entregues para clientes",
    intro:
      "Alguns sites recentes no ar, todos feitos na minha plataforma multi-tenant.",
    visit: "Visitar",
    opensNew: "abre em nova aba",
    desktopAlt: "Captura de tela no desktop de",
    mobileAlt: "Captura de tela no celular de",
    items: {
      thfireplaces: "Loja de lareiras com catálogo online.",
      bowest: "Loja de eletrodomésticos com catálogo online completo.",
      kapstone: "Instaladora de revestimento em pedra, com galeria de obras.",
      shoreside: "Limpeza de janelas com orçamento online.",
      heirloom: "Limpeza de tapetes com orçamento na hora e calculadora de preço.",
      homebath: "Reforma de banheiros com galeria de obras.",
      clearview: "Limpeza de fachadas com comparação de antes e depois.",
      reglazing: "Restauração de banheiras com orçamento por foto.",
    },
  },
  experience: {
    title: "Experiência",
    present: "atual",
    roles: [
      {
        company: "Fusion Media YYC",
        url: "https://fusionmediayyc.com",
        about: "Agência digital de Calgary que cria sites e software para empresas locais.",
        role: "Desenvolvedor de Software",
        place: "Calgary, AB",
        dates: "fev 2025 – atual",
        points: [
          "Projetei um CMS headless multi-tenant (SaaS) e os sites em Next.js que ele sustenta, num monorepo TypeScript com um kit de site compartilhado.",
          "Coloquei IA generativa em produção: busca RAG, ferramentas de conteúdo com LLM, agentes de voz, feeds de produtos para IA e um visualizador de ambientes com visão computacional.",
          "Integrei por API CRM, financeiro, pagamentos, frete e analytics: Zoho, QuickBooks, Square, UPS e GA4.",
          "Cuido do ciclo todo: design, código, testes (Playwright, Vitest), CI e deploy (Docker, Render, Cloudflare).",
        ],
        skills: ["TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "pgvector", "LLMs", "RAG", "PyTorch", "Docker"],
      },
      {
        company: "Dura Software",
        url: "https://dura.software",
        about: "Empresa de San Antonio, Texas, que compra e opera empresas de software B2B a longo prazo.",
        role: "Desenvolvedor de Software Sênior",
        place: "Remoto (EUA)",
        dates: "dez 2023 – ago 2024",
        points: [
          "Quebrei um monólito em microsserviços em contêineres, com Docker e mensageria RabbitMQ.",
          "Conduzi uma migração para a AWS que reduziu o custo mensal de infraestrutura em cerca de 30%.",
          "Modernizei um sistema legado em Classic ASP para PHP e Laravel.",
          "Criei apps iOS e Android multiplataforma com Cordova e React Native.",
        ],
        skills: ["AWS", "Docker", "RabbitMQ", "Microsserviços", "PHP", "Laravel", "React Native", "Cordova"],
      },
      {
        company: "PROMAD (antes GRUPO API)",
        url: "https://promad.adv.br",
        about: "Empresa brasileira de tecnologia jurídica. Seu SaaS, o INTEGRA, ajuda escritórios a gerir processos e acompanhar intimações; ela também cria sites para advogados.",
        role: "Desenvolvedor de Software Sênior",
        place: "Brasil · remoto desde 2016",
        dates: "mai 2012 – dez 2023",
        points: [
          "Mais de 11 anos: Desenvolvedor Full Stack (2012–2016), depois Desenvolvedor de Software Sênior (2016–2023).",
          "Liderei a migração do banco de dados de Oracle para PostgreSQL.",
          "Criei robôs de captura de dados (scraping e automação) em Node.js e PostgreSQL.",
          "Levei o time para o ágil, com Scrum e Kanban.",
          "Desenvolvi recursos web full stack em PHP, Yii2, Classic ASP e jQuery.",
          "Otimizei Nginx e Elasticsearch.",
        ],
        skills: ["Node.js", "PHP", "Yii2", "PostgreSQL", "Oracle", "Elasticsearch", "Nginx", "Scrum"],
      },
      {
        company: "DBServer, WBI On Life, Brivia",
        url: "",
        about: "Onde comecei. A DBServer é uma software house de Porto Alegre (desde 1993) que cria sistemas sob medida para empresas. A WBI On Life hoje é o Instituto da Transformação Digital. A Brivia é uma agência digital, hoje um grupo de tecnologia e marketing.",
        role: "Desenvolvedor de Software",
        place: "Brasil",
        dates: "2007 – 2012",
        points: ["Primeiros anos criando sites e software web em agências e numa software house."],
        skills: [],
      },
    ],
  },
  stack: {
    title: "Stack",
    groups: {
      ai: "IA e ML",
      lang: "Linguagens e frameworks",
      data: "Dados e nuvem",
      integrations: "Integrações",
    },
    practices: {
      label: "Práticas",
      value: "SaaS multi-tenant, APIs REST, microsserviços, filas de mensagens, modernização de legado, migração de banco de dados, redução de custo na nuvem, scraping e automação, testes E2E, CI, Scrum, Kanban",
    },
  },
  contact: {
    title: "Vamos conversar",
    lede: "Procurando um engenheiro sênior ou de IA? O e-mail é o jeito mais rápido de falar comigo.",
    based: "Moro em Calgary, AB",
    copy: "Copiar e-mail",
    copied: "Copiado",
  },
  footer: {
    note: "Feito com Next.js e TypeScript. Exportado como site estático.",
  },
  notFound: {
    title: "Página não encontrada",
    back: "Voltar ao início",
  },
};
