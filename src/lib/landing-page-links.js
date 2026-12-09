const DOC_RESOURCES_DATA = [
  {
    url: "https://developer.mozilla.org/fr/docs/Web",
    enUrl: "https://developer.mozilla.org/en-US/docs/Web",
    itUrl: "https://developer.mozilla.org/en-US/docs/Web",
    topics: ["web", "site", "website", "sito", "sviluppo", "frontend", "javascript", "html", "css", "seo", "application", "applicazione"],
    copy: {
      fr: {
        title: "MDN Web Docs — Documentation des technologies Web",
        description: "Référence officielle sur HTML, CSS, JavaScript et les API Web standards.",
      },
      en: {
        title: "MDN Web Docs — Web technology documentation",
        description: "Official reference for HTML, CSS, JavaScript and standard Web APIs.",
      },
      it: {
        title: "MDN Web Docs — Documentazione delle tecnologie Web",
        description: "Riferimento ufficiale su HTML, CSS, JavaScript e API Web standard.",
      },
    },
  },
  {
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility",
    topics: ["web", "site", "website", "sito", "ui", "ux", "accessibilite", "accessibility", "accessibilita", "mobile", "ecommerce"],
    copy: {
      fr: {
        title: "MDN — Accessibilité web (a11y)",
        description: "Bonnes pratiques pour concevoir des interfaces utilisables sur tous les écrans et technologies d’assistance.",
      },
      en: {
        title: "MDN — Web Accessibility (a11y)",
        description: "Best practices for building interfaces usable across all screens and assistive technologies.",
      },
      it: {
        title: "MDN — Accessibilità web (a11y)",
        description: "Buone pratiche per progettare interfacce utilizzabili su tutti gli schermi e tecnologie assistive.",
      },
    },
  },
  {
    url: "https://developer.mozilla.org/en-US/docs/Web/Performance",
    topics: ["web", "site", "website", "sito", "performance", "prestazioni", "vitesse", "speed", "velocita", "seo", "frontend"],
    copy: {
      fr: {
        title: "MDN — Performance Web",
        description: "Principes techniques pour optimiser le temps de chargement et la fluidité d’affichage.",
      },
      en: {
        title: "MDN — Web Performance",
        description: "Technical principles for optimizing load time and rendering smoothness.",
      },
      it: {
        title: "MDN — Performance Web",
        description: "Principi tecnici per ottimizzare i tempi di caricamento e la fluidità di rendering.",
      },
    },
  },
  {
    url: "https://nextjs.org/docs",
    topics: ["next", "nextjs", "react", "web", "plateforme", "platform", "piattaforma", "saas", "ecommerce", "seo", "application", "applicazione"],
    copy: {
      fr: {
        title: "Next.js — Documentation officielle",
        description: "Architecture App Router, rendu serveur (SSR/SSG) et performances pour applications web modernes.",
      },
      en: {
        title: "Next.js — Official documentation",
        description: "App Router architecture, server rendering (SSR/SSG) and performance for modern web applications.",
      },
      it: {
        title: "Next.js — Documentazione ufficiale",
        description: "Architettura App Router, rendering lato server (SSR/SSG) e prestazioni per applicazioni web moderne.",
      },
    },
  },
  {
    url: "https://nextjs.org/docs/app/getting-started/metadata-and-og-images",
    topics: ["next", "nextjs", "seo", "google", "site", "website", "sito", "web", "referencement"],
    copy: {
      fr: {
        title: "Next.js — Métadonnées et SEO technique",
        description: "Configuration des balises canoniques, Open Graph, sitemaps et indexation sur Google.",
      },
      en: {
        title: "Next.js — Metadata and technical SEO",
        description: "Configuring canonical tags, Open Graph metadata, sitemaps and Google indexing.",
      },
      it: {
        title: "Next.js — Metadati e SEO tecnico",
        description: "Configurazione di tag canonici, Open Graph, sitemap e indicizzazione su Google.",
      },
    },
  },
  {
    url: "https://react.dev/learn",
    topics: ["react", "frontend", "web", "application", "applicazione", "saas", "dashboard"],
    copy: {
      fr: {
        title: "React — Documentation officielle",
        description: "Conception d’interfaces modulaires et réactives pour applications web.",
      },
      en: {
        title: "React — Official documentation",
        description: "Designing modular and reactive user interfaces for web applications.",
      },
      it: {
        title: "React — Documentazione ufficiale",
        description: "Progettazione di interfacce modulari e reattive per applicazioni web.",
      },
    },
  },
  {
    url: "https://web.dev/articles/vitals",
    topics: ["seo", "google", "performance", "prestazioni", "web", "site", "website", "sito", "ecommerce", "vitesse", "speed", "velocita"],
    copy: {
      fr: {
        title: "web.dev — Core Web Vitals (Google)",
        description: "Indicateurs essentiels mesurés par Google (LCP, INP, CLS) pour l’expérience utilisateur et le classement.",
      },
      en: {
        title: "web.dev — Core Web Vitals (Google)",
        description: "Essential metrics measured by Google (LCP, INP, CLS) for user experience and search ranking.",
      },
      it: {
        title: "web.dev — Core Web Vitals (Google)",
        description: "Indicatori essenziali misurati da Google (LCP, INP, CLS) per l'esperienza utente e il posizionamento.",
      },
    },
  },
  {
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    topics: ["seo", "google", "referencement", "site", "website", "sito", "web", "local", "locale", "geo"],
    copy: {
      fr: {
        title: "Google Search Central — Guide de démarrage SEO",
        description: "Recommandations officielles de Google pour l’exploration, la structure sémantique et l’indexation.",
      },
      en: {
        title: "Google Search Central — SEO Starter Guide",
        description: "Official Google recommendations for crawling, semantic structure and search indexing.",
      },
      it: {
        title: "Google Search Central — Guida introduttiva alla SEO",
        description: "Raccomandazioni ufficiali di Google per scansione, struttura semantica e indicizzazione.",
      },
    },
  },
  {
    url: "https://schema.org/docs/gs.html",
    topics: ["seo", "geo", "ia", "ai", "google", "schema", "local", "locale"],
    copy: {
      fr: {
        title: "Schema.org — Données structurées JSON-LD",
        description: "Vocabulaire standardisé utilisé par Google et les moteurs IA pour comprendre les services et FAQ.",
      },
      en: {
        title: "Schema.org — JSON-LD structured data",
        description: "Standardized vocabulary used by Google and AI search engines to understand services and FAQs.",
      },
      it: {
        title: "Schema.org — Dati strutturati JSON-LD",
        description: "Vocabolario standardizzato usato da Google e dai motori IA per comprendere servizi e FAQ.",
      },
    },
  },
  {
    url: "https://platform.openai.com/docs/overview",
    topics: ["ia", "ai", "llm", "chatbot", "automatisation", "automation", "automazione", "agent", "openai", "intelligenza artificiale"],
    copy: {
      fr: {
        title: "OpenAI — Documentation API et modèles IA",
        description: "Référence technique pour l’intégration d’assistants, d’automatisations et de modèles de langage.",
      },
      en: {
        title: "OpenAI — API and AI models documentation",
        description: "Technical reference for integrating assistants, automations and language models.",
      },
      it: {
        title: "OpenAI — Documentazione API e modelli IA",
        description: "Riferimento tecnico per l'integrazione di assistenti, automazioni e modelli linguistici.",
      },
    },
  },
  {
    url: "https://ai.google.dev/gemini-api/docs",
    topics: ["ia", "ai", "gemini", "llm", "chatbot", "automatisation", "automation", "automazione", "agent", "intelligenza artificiale"],
    copy: {
      fr: {
        title: "Google Gemini API — Documentation développeur",
        description: "Intégration de modèles multimodaux et génération structurée dans les applications métier.",
      },
      en: {
        title: "Google Gemini API — Developer documentation",
        description: "Integrating multimodal models and structured generation into business applications.",
      },
      it: {
        title: "Google Gemini API — Documentazione per sviluppatori",
        description: "Integrazione di modelli multimodali e generazione strutturata nelle applicazioni aziendali.",
      },
    },
  },
  {
    url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    topics: ["ia", "ai", "llm", "securite", "security", "sicurezza", "chatbot", "agent", "intelligenza artificiale"],
    copy: {
      fr: {
        title: "OWASP — Sécurité des applications IA et LLM",
        description: "Bonnes pratiques de sécurité contre l’injection de prompt et la fuite de données dans les systèmes IA.",
      },
      en: {
        title: "OWASP — AI and LLM application security",
        description: "Security best practices against prompt injection and data leakage in AI systems.",
      },
      it: {
        title: "OWASP — Sicurezza delle applicazioni IA e LLM",
        description: "Buone pratiche di sicurezza contro prompt injection e fuga di dati nei sistemi di intelligenza artificiale.",
      },
    },
  },
  {
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    topics: ["ia", "ai", "llm", "gouvernance", "governance", "automatisation", "automation", "automazione", "intelligenza artificiale"],
    copy: {
      fr: {
        title: "NIST — AI Risk Management Framework",
        description: "Cadre de référence pour concevoir des systèmes d’intelligence artificielle fiables et gouvernés.",
      },
      en: {
        title: "NIST — AI Risk Management Framework",
        description: "Reference framework for designing trustworthy and well-governed artificial intelligence systems.",
      },
      it: {
        title: "NIST — AI Risk Management Framework",
        description: "Quadro di riferimento per progettare sistemi di intelligenza artificiale affidabili e governati.",
      },
    },
  },
  {
    url: "https://reactnative.dev/docs/getting-started",
    topics: ["mobile", "ios", "android", "application mobile", "mobile app", "applicazione mobile", "react native"],
    copy: {
      fr: {
        title: "React Native — Documentation officielle",
        description: "Développement d’applications mobiles iOS et Android performantes à partir d’une base partagée.",
      },
      en: {
        title: "React Native — Official documentation",
        description: "Building high-performance iOS and Android mobile apps from a shared codebase.",
      },
      it: {
        title: "React Native — Documentazione ufficiale",
        description: "Sviluppo di applicazioni mobile iOS e Android performanti da una codebase condivisa.",
      },
    },
  },
  {
    url: "https://nodejs.org/docs/latest/api/",
    topics: ["backend", "api", "node", "nodejs", "logiciel", "software", "plateforme", "platform", "piattaforma", "saas", "wfm"],
    copy: {
      fr: {
        title: "Node.js — Documentation API",
        description: "Référence officielle pour les API backend, services temps réel et intégrations serveur.",
      },
      en: {
        title: "Node.js — API documentation",
        description: "Official reference for backend APIs, real-time services and server integrations.",
      },
      it: {
        title: "Node.js — Documentazione API",
        description: "Riferimento ufficiale per API backend, servizi in tempo reale e integrazioni lato server.",
      },
    },
  },
  {
    url: "https://www.mongodb.com/docs/",
    topics: ["base de donnees", "database", "mongodb", "backend", "plateforme", "platform", "piattaforma", "saas", "api"],
    copy: {
      fr: {
        title: "MongoDB — Documentation officielle",
        description: "Modélisation de données, indexation et performances pour applications web évolutives.",
      },
      en: {
        title: "MongoDB — Official documentation",
        description: "Data modeling, indexing and performance for scalable web applications.",
      },
      it: {
        title: "MongoDB — Documentazione ufficiale",
        description: "Modellazione dei dati, indicizzazione e prestazioni per applicazioni web scalabili.",
      },
    },
  },
  {
    url: "https://owasp.org/www-project-top-ten/",
    topics: ["securite", "security", "sicurezza", "web", "api", "logiciel", "software", "saas", "ecommerce", "plateforme", "platform", "piattaforma"],
    copy: {
      fr: {
        title: "OWASP Top 10 — Sécurité des applications web",
        description: "Référentiel des risques critiques de sécurité web et mesures de protection recommandées.",
      },
      en: {
        title: "OWASP Top 10 — Web application security",
        description: "Reference guide to critical web security risks and recommended mitigation controls.",
      },
      it: {
        title: "OWASP Top 10 — Sicurezza delle applicazioni web",
        description: "Riferimento sui rischi critici di sicurezza web e sulle contromisure consigliate.",
      },
    },
  },
  {
    url: "https://www.typescriptlang.org/docs/",
    topics: ["typescript", "javascript", "next", "react", "logiciel", "software", "saas"],
    copy: {
      fr: {
        title: "TypeScript — Documentation officielle",
        description: "Typage statique pour fiabiliser les bases de code web et réduire les régressions.",
      },
      en: {
        title: "TypeScript — Official documentation",
        description: "Static typing to improve web codebase reliability and reduce regressions.",
      },
      it: {
        title: "TypeScript — Documentazione ufficiale",
        description: "Tipizzazione statica per rendere più affidabili le codebase web e ridurre le regressioni.",
      },
    },
  },
];

const INTERNAL_PILLAR_DATA = [
  {
    path: "/applications-sur-mesure",
    topics: ["web", "application", "applicazione", "logiciel", "software", "saas", "erp", "crm", "wfm", "gestion", "management", "gestione"],
    label: {
      fr: "Applications web sur mesure",
      en: "Custom web applications",
      it: "Applicazioni web su misura",
    },
  },
  {
    path: "/plateformes-web",
    topics: ["plateforme", "platform", "piattaforma", "portail", "portal", "portale", "ecommerce", "site", "website", "sito", "marketplace", "seo", "ia", "ai"],
    label: {
      fr: "Plateformes web & portails métier",
      en: "Web platforms & business portals",
      it: "Piattaforme web e portali aziendali",
    },
  },
  {
    path: "/application-mobile",
    topics: ["mobile", "ios", "android", "app", "react native", "applicazione mobile"],
    label: {
      fr: "Applications mobiles iOS & Android",
      en: "iOS & Android mobile apps",
      it: "Applicazioni mobile iOS e Android",
    },
  },
  {
    path: "/application-desktop",
    topics: ["desktop", "bureau", "logiciel", "software", "windows", "mac", "interne", "internal"],
    label: {
      fr: "Applications desktop sur mesure",
      en: "Custom desktop applications",
      it: "Applicazioni desktop su misura",
    },
  },
  {
    path: "/blog",
    topics: ["blog", "guide", "guida", "ia", "ai", "web", "seo"],
    label: {
      fr: "Blog technique et guides projets",
      en: "Technical blog and project guides",
      it: "Blog tecnico e guide di progetto",
    },
  },
  {
    path: "/about",
    topics: ["a propos", "about", "chi sono", "parcours", "developpeur", "developer", "sviluppatore", "workforce", "wfm", "planner", "manager", "analyst", "formateur", "instructor", "project", "chef de projet"],
    label: {
      fr: "À propos de Yassine EL MOUSS",
      en: "About Yassine EL MOUSS",
      it: "Chi è Yassine EL MOUSS",
    },
  },
  {
    path: "/plan-du-site",
    topics: ["plan", "sitemap", "mappa", "services", "servizi", "villes", "cities", "citta"],
    label: {
      fr: "Plan complet du site",
      en: "Full site map",
      it: "Mappa completa del sito",
    },
  },
];

function resolveLocale(locale) {
  return locale === "en" || locale === "it" ? locale : "fr";
}

export function getVerifiedDocResources(locale = "fr") {
  const safeLocale = resolveLocale(locale);
  return DOC_RESOURCES_DATA.map((item) => {
    const url =
      safeLocale === "en" && item.enUrl
        ? item.enUrl
        : safeLocale === "it" && item.itUrl
          ? item.itUrl
          : item.url;
    const copy = item.copy[safeLocale] || item.copy.fr;
    return {
      title: copy.title,
      url,
      description: copy.description,
      topics: item.topics,
    };
  });
}

export function getInternalPillarLinks(locale = "fr") {
  const safeLocale = resolveLocale(locale);
  return INTERNAL_PILLAR_DATA.map((item) => ({
    href: `/${safeLocale}${item.path}`,
    label: item.label[safeLocale] || item.label.fr,
    topics: item.topics,
  }));
}

export const VERIFIED_DOC_RESOURCES = getVerifiedDocResources("fr");
export const INTERNAL_PILLAR_LINKS = getInternalPillarLinks("fr");

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function selectFallbackDocResources(keyword, count = 4, locale = "fr") {
  const normalized = normalizeText(keyword);
  const resources = getVerifiedDocResources(locale);
  const scored = resources.map((resource, index) => {
    const score = resource.topics.reduce(
      (sum, topic) => (normalized.includes(topic) ? sum + 3 : sum),
      0,
    );
    return { resource, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, count).map(({ resource }) => ({
    title: resource.title,
    url: resource.url,
    description: resource.description,
  }));
}

export function selectInternalPillarLinks(keyword, count = 4, locale = "fr", pageType = "service") {
  const normalized = normalizeText(keyword);
  const links = getInternalPillarLinks(locale);
  const scored = links.map((item, index) => {
    let score = item.topics.reduce(
      (sum, topic) => (normalized.includes(topic) ? sum + 2 : sum),
      0,
    );
    const isAbout = item.href.endsWith("/about");
    const isBlog = item.href.endsWith("/blog");
    const isSitemap = item.href.endsWith("/plan-du-site");
    if (pageType === "role") {
      if (isAbout) score += 8;
      if (isBlog || isSitemap) score += 4;
    } else if (pageType === "article") {
      if (isBlog) score += 8;
      if (isAbout || isSitemap) score += 4;
    }
    return { item, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, count).map(({ item }) => ({
    href: item.href,
    label: item.label,
  }));
}

export function isValidHttpsUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "https:" && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}
