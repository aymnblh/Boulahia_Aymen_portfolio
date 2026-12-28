export type Lang = 'fr' | 'en';

export type ProjectCategory = 'all' | 'research-genai' | 'ml-data' | 'ai-products';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  status: LocalizedText;
  summary: LocalizedText;
  highlights: {
    fr: string[];
    en: string[];
  };
  stack: string[];
  year: string;
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: LocalizedText;
  testingNote?: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  bullets: {
    fr: string[];
    en: string[];
  };
  stack: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  school: string;
  location: LocalizedText;
  period: LocalizedText;
  status?: LocalizedText;
}

export const PROFILE = {
  name: 'Aymen Mohamed Boulahia',
  initials: 'AB',
  email: 'boulahia98aymen@gmail.com',
  github: 'https://github.com/aymnblh',
  linkedin: 'https://www.linkedin.com/in/aymen-mohamed-boulahia-503247a2/',
  location: {
    fr: 'Paris · Europe · Full Remote',
    en: 'Paris · Europe · Full Remote',
  },
  availability: {
    fr: 'Ouvert aux opportunités : Freelance, Alternance, CDD, CDI',
    en: 'Open to opportunities: Freelance, Apprenticeship, Fixed-term, Permanent',
  },
  headline: {
    fr: "IA Générative, Data & automatisation — de l'idée au produit.",
    en: 'Generative AI, Data & automation — from idea to working product.',
  },
  roleSubtitle: {
    fr: 'Data Science · IA Générative (RAG, GraphRAG) · n8n & MCP — avec un vrai plus en développement',
    en: 'Data Science · Generative AI (RAG, GraphRAG) · n8n & MCP — with a strong dev edge',
  },
  bio: {
    fr: "J'aime m'attaquer à des sujets concrets et encore ouverts : comparer des architectures RAG et GraphRAG, concevoir des chatbots IA métier ou automatiser des flux complexes avec n8n et MCP. Habitué à avancer en autonomie et à apprendre vite sur le terrain, j'appuie ma maîtrise de l'IA générative et de la Data sur un socle solide en développement logiciel pour livrer des solutions utilisables.",
    en: 'I enjoy tackling concrete, open-ended problems — benchmarking RAG vs GraphRAG architectures, building domain AI chatbots, and automating complex workflows with n8n and MCP. Comfortable taking ownership and picking up new territory fast, I pair solid Generative AI & Data foundations with software development to ship usable products.',
  },
};

export const UI = {
  nav: {
    projects: { fr: 'Projets', en: 'Projects' },
    experience: { fr: 'Expérience', en: 'Experience' },
    skills: { fr: 'Compétences', en: 'Skills' },
    education: { fr: 'Formation', en: 'Education' },
    contact: { fr: 'Contact', en: 'Contact' },
  },
  hero: {
    primaryCta: { fr: 'Explorer mes projets IA & Data', en: 'Explore AI & Data projects' },
    secondaryCta: { fr: 'Me contacter', en: 'Get in touch' },
  },
  stats: [
    { value: '3 ans', label: { fr: "+ stage alterné (Mob&Tic)", en: '+ work-study (Mob&Tic)' } },
    { value: 'IA Gen · n8n · MCP', label: { fr: 'domaine principal', en: 'core focus' } },
    { value: 'FR / EN / AR', label: { fr: 'langues de travail', en: 'working languages' } },
  ],
  sections: {
    projects: {
      eyebrow: { fr: 'Projets IA & Data', en: 'AI & Data Work' },
      title: { fr: 'Recherche, IA appliquée & produits livrés', en: 'Research, applied AI & shipped products' },
      description: {
        fr: "Travaux centrés sur l'IA générative, le Machine Learning, l'automatisation et la Data, complétés par une capacité de développement complet.",
        en: 'Work centered on Generative AI, Machine Learning, automation, and Data, complemented by end-to-end software development.',
      },
      viewDetails: { fr: 'Voir les détails', en: 'View details' },
      closeModal: { fr: 'Fermer', en: 'Close' },
      keyFeatures: { fr: 'Approche, architecture & résultats', en: 'Approach, architecture & highlights' },
      stackLabel: { fr: 'Stack technique', en: 'Tech stack' },
      githubLink: { fr: 'Voir sur GitHub', en: 'View on GitHub' },
      filters: {
        all: { fr: 'Tous', en: 'All' },
        'research-genai': { fr: 'IA Générative & Recherche', en: 'GenAI & Research' },
        'ml-data': { fr: 'Machine Learning & Data', en: 'Machine Learning & Data' },
        'ai-products': { fr: 'Produits IA & Dev', en: 'AI Products & Dev' },
      } as Record<ProjectCategory, LocalizedText>,
    },
    experience: {
      eyebrow: { fr: 'Parcours', en: 'Career' },
      title: { fr: 'Expériences professionnelles', en: 'Work experience' },
      description: {
        fr: "3 ans d'expérience en IA, Data et développement, plus un stage alterné chez Mob&Tic et des missions e-commerce à temps partiel.",
        en: '3 years of experience across AI, Data, and development, plus a work-study internship at Mob&Tic and part-time e-commerce roles.',
      },
    },
    skills: {
      eyebrow: { fr: 'Compétences', en: 'Skills' },
      title: { fr: 'Compétences & stack technique', en: 'Skills & tech stack' },
      description: {
        fr: "Orienté IA Générative, Data Science et automatisation (n8n, MCP), avec le développement logiciel comme vrai plus pour transformer les prototypes en produits.",
        en: 'Focused on Generative AI, Data Science, and automation (n8n, MCP), with software engineering as a practical plus to turn prototypes into products.',
      },
    },
    education: {
      eyebrow: { fr: 'Formation', en: 'Education' },
      title: { fr: 'Diplômes & cursus', en: 'Degrees & academic background' },
    },
    contact: {
      eyebrow: { fr: 'Contact', en: 'Contact' },
      title: { fr: 'Un défi IA ou Data à relever ?', en: 'Have an AI or Data challenge?' },
      description: {
        fr: 'Ouvert aux opportunités en IA Générative, Data Science & automatisation (Freelance, Alternance, CDD, CDI — Paris, Europe ou Full Remote).',
        en: 'Open to Generative AI, Data Science & automation opportunities (Freelance, Apprenticeship, Fixed-term, Permanent — Paris, Europe, or Full Remote).',
      },
      sendEmail: { fr: 'Envoyer un email', en: 'Send an email' },
      copyEmail: { fr: "Copier l'adresse", en: 'Copy email' },
      copied: { fr: 'Copié !', en: 'Copied!' },
      form: {
        title: { fr: 'Envoyer un message', en: 'Send a message' },
        nameLabel: { fr: 'Votre nom', en: 'Your name' },
        namePlaceholder: { fr: 'Ex. Sarah Martin', en: 'e.g. Sarah Martin' },
        emailLabel: { fr: 'Votre email', en: 'Your email' },
        emailPlaceholder: { fr: 'vous@exemple.com', en: 'you@example.com' },
        messageLabel: { fr: 'Message', en: 'Message' },
        messagePlaceholder: {
          fr: 'Parlez-moi de votre projet ou opportunité...',
          en: 'Tell me about your project or opportunity...',
        },
        submit: { fr: 'Envoyer', en: 'Send' },
        sending: { fr: 'Envoi...', en: 'Sending...' },
        success: {
          fr: 'Message envoyé ! Je vous répondrai rapidement.',
          en: 'Message sent! I will get back to you soon.',
        },
        error: {
          fr: "Impossible d'envoyer pour le moment. Vous pouvez utiliser Gmail ou copier mon adresse.",
          en: 'Could not send right now. You can open Gmail or copy my email address.',
        },
        openGmail: { fr: 'Ouvrir dans Gmail', en: 'Open in Gmail' },
      },
    },
  },
  footer: {
    rights: {
      fr: 'Tous droits réservés.',
      en: 'All rights reserved.',
    },
    builtWith: {
      fr: 'Conçu avec React, TypeScript & Vite',
      en: 'Built with React, TypeScript & Vite',
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'graphrag-vs-rag',
    title: 'GraphRAG vs RAG — Benchmark',
    subtitle: {
      fr: 'Projet de recherche comparatif : RAG vectoriel classique vs GraphRAG sur graphes de connaissances',
      en: 'Comparative research project: Classic Vector RAG vs Knowledge-Graph GraphRAG',
    },
    category: 'research-genai',
    categoryLabel: { fr: 'Recherche IA', en: 'AI Research' },
    status: { fr: 'Projet de recherche', en: 'Research project' },
    year: '2026',
    summary: {
      fr: "Étude expérimentale et benchmark méthodologique comparant les architectures RAG vectorielles classiques (embeddings + ChromaDB) aux approches GraphRAG (graphes de connaissances Neo4j) sur le raisonnement multi-sauts, la fidélité factuelle et le coût d'inférence.",
      en: 'Experimental study and benchmark comparing classic dense-vector RAG (embeddings + ChromaDB) against GraphRAG (Neo4j knowledge graphs) on multi-hop reasoning, factual faithfulness, and inference cost.',
    },
    highlights: {
      fr: [
        "Protocole d'évaluation reproductible mesurant précision de récupération, fidélité des réponses, taux d'hallucination et latence.",
        "Pipeline d'extraction d'entités et de relations pour structurer des corpus non structurés en graphes de connaissances sous Neo4j.",
        'Analyse des compromis entre recherche vectorielle dense, traversée de graphe et stratégies hybrides selon la complexité des requêtes.',
        'Recommandations concrètes de choix d’architecture (coût tokens, maintenance du graphe, fraîcheur des données).',
      ],
      en: [
        'Reproducible evaluation protocol measuring retrieval precision, answer faithfulness, hallucination rate, and latency.',
        'Entity and relation extraction pipeline transforming unstructured corpora into Neo4j knowledge graphs.',
        'Trade-off analysis between dense vector search, graph traversal, and hybrid retrieval strategies across query complexity levels.',
        'Actionable architecture guidelines covering token cost, graph maintenance, and data freshness.',
      ],
    },
    stack: ['Python', 'GraphRAG', 'RAG', 'Neo4j', 'ChromaDB', 'LLMs', 'NLP', 'Benchmarking'],
    githubUrl: 'https://github.com/aymnblh',
  },
  {
    id: 'houdour-ai-chatbot',
    title: 'Chatbot IA — Houdour',
    subtitle: {
      fr: "Assistant conversationnel IA intégré à la plateforme d'émargement & gestion académique Houdour",
      en: 'AI conversational assistant integrated into the Houdour attendance & academic platform',
    },
    category: 'research-genai',
    categoryLabel: { fr: 'IA Générative & NLP', en: 'GenAI & NLP' },
    status: { fr: 'En développement actif', en: 'Active development' },
    year: '2026',
    summary: {
      fr: "Conception et intégration d'un chatbot IA métier au sein de Houdour pour assister étudiants et équipes administratives (absences, justificatifs, règlements, suivi de scolarité) dans un environnement multi-tenant isolé.",
      en: 'Design and integration of a domain-specific AI chatbot inside Houdour to assist students and academic staff (attendance, justifications, policies, tuition tracking) within an isolated multi-tenant architecture.',
    },
    highlights: {
      fr: [
        'Assistant IA conversationnel contextuel connecté aux données académiques avec garde-fous et réponses sourcées sur les règles de chaque établissement.',
        'Intégration au backend FastAPI + PostgreSQL 16 (Row-Level Security forcé par tenant) garantissant une séparation stricte entre écoles.',
        'Automatisation des demandes récurrentes (seuils d’absences, dépôt de justificatifs, statut des documents officiels QR-vérifiés).',
        'Socle technique complet : Redis, JWT RS256, rate limiting et application mobile Flutter.',
      ],
      en: [
        'Context-aware conversational AI assistant connected to institutional rules and academic data with guardrails and grounded responses.',
        'Integrated with a FastAPI + PostgreSQL 16 backend (forced Row-Level Security per tenant) ensuring strict separation between schools.',
        'Automates recurring inquiries around absence thresholds, justification uploads, and QR-verified official document status.',
        'Solid technical foundation: Redis, RS256 JWT, rate limiting, and Flutter mobile app.',
      ],
    },
    stack: ['Python', 'LLMs', 'RAG', 'FastAPI', 'PostgreSQL (RLS)', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/aymnblh',
  },
  {
    id: 'oneshoot',
    title: 'OneShoot',
    subtitle: {
      fr: 'Marketplace & comparateur de prix avec suggestions et chatbot IA conseiller',
      en: 'Marketplace & price comparison app with smart suggestions and AI advisor chatbot',
    },
    category: 'ai-products',
    categoryLabel: { fr: 'Produit IA & Marketplace', en: 'AI Product & Marketplace' },
    status: { fr: 'En cours de dev (80 % prêt) · Dépôt privé', en: 'In development (80% ready) · Private repo' },
    year: '2026',
    summary: {
      fr: "Application marketplace qui compare les prix, propose des suggestions selon ce que l'utilisateur recherche et intègre un chatbot IA pour conseiller le client sur les révisions et les frais à prévoir.",
      en: 'Marketplace app that compares prices, suggests options based on user needs, and includes an AI chatbot to advise buyers on upcoming maintenance and expected costs.',
    },
    highlights: {
      fr: [
        'Comparaison des prix entre offres pour trouver rapidement le bon rapport qualité-prix.',
        'Suggestions adaptées selon les critères et le budget recherchés.',
        'Chatbot IA qui conseille le client sur les révisions, entretiens et frais à prévoir avant achat.',
        'Avancement à 80 %, en cours de finalisation (dépôt privé).',
      ],
      en: [
        'Price comparison across listings to quickly find the best value.',
        'Tailored suggestions based on user criteria and budget.',
        'AI advisor chatbot estimating upcoming maintenance, servicing, and expected costs before buying.',
        '80% complete, currently being finalized (private repository).',
      ],
    },
    stack: ['AI / LLMs', 'Chatbot IA', 'Recommandation', 'Comparateur de prix', 'React', 'TypeScript'],
  },
  {
    id: 'voice-gender-recognition',
    title: 'Voice Gender Recognition',
    subtitle: {
      fr: 'Pipeline Machine Learning & Big Data pour classification audio en temps réel',
      en: 'End-to-end Machine Learning & Big Data pipeline for real-time audio classification',
    },
    category: 'ml-data',
    categoryLabel: { fr: 'ML & Big Data', en: 'ML & Big Data' },
    status: { fr: 'Terminé', en: 'Completed' },
    year: '2026',
    summary: {
      fr: "Pipeline complet de Machine Learning allant de l'ingestion distribuée de métadonnées audio avec PySpark jusqu'à l'inférence temps réel dans le navigateur via une API Flask dockerisée.",
      en: 'End-to-end Machine Learning pipeline from distributed audio metadata ingestion with PySpark to real-time browser inference via a Dockerized Flask API.',
    },
    highlights: {
      fr: [
        'Ingestion et structuration des métadonnées audio (.wav) avec PySpark et extraction parallèle de features acoustiques (13 MFCC, ZCR, Spectral Centroid/Bandwidth/Rolloff, pitch F0) via Librosa & Joblib.',
        'Benchmark rigoureux sous Pipeline Scikit-Learn (StandardScaler + Régression Logistique, SVM RBF, Random Forest, Gradient Boosting) avec validation croisée, matrice de confusion et courbe ROC.',
        'Analyse exploratoire (EDA) complète : distributions KDE, séparation des classes et corrélation des features.',
        'API Flask conteneurisée (Docker) + interface web temps réel via Web Audio API (WAV 16-bit Mono côté client).',
      ],
      en: [
        'Audio metadata (.wav) ingestion with PySpark and parallel acoustic feature extraction (13 MFCCs, ZCR, Spectral Centroid/Bandwidth/Rolloff, F0 pitch) using Librosa & Joblib.',
        'Model benchmarking inside a Scikit-Learn Pipeline (StandardScaler + Logistic Regression, RBF SVM, Random Forest, Gradient Boosting) with cross-validation, confusion matrix, and ROC curves.',
        'Comprehensive exploratory data analysis (KDE distributions, class separability boxplots, feature correlation matrix).',
        'Dockerized Flask API connected to a Web Audio API frontend (client-side 16-bit Mono WAV conversion).',
      ],
    },
    stack: ['Python', 'PySpark', 'Librosa', 'Scikit-Learn', 'Joblib', 'Flask', 'Docker'],
    githubUrl: 'https://github.com/aymnblh',
  },
  {
    id: 'scolia',
    title: 'Scolia',
    subtitle: {
      fr: 'Plateforme de gestion scolaire multi-tenant — déployée en phase de test',
      en: 'Multi-tenant school management & analytics platform — live in testing phase',
    },
    category: 'ai-products',
    categoryLabel: { fr: 'Data & Full-Stack', en: 'Data & Full-Stack' },
    status: { fr: 'Phase de test (Pilote) · Dépôt privé', en: 'Testing phase (Pilot) · Private repo' },
    year: '2025',
    summary: {
      fr: "Application SaaS pour directions, enseignants et parents (Web, Mobile & API) avec tableaux de bord mensuels et séparation stricte des données par école. Déployée sur Vercel en phase de test.",
      en: 'SaaS app for school directors, teachers, and parents (Web, Mobile & API) with monthly dashboards and strict data isolation per school. Live on Vercel in testing phase.',
    },
    testingNote: {
      fr: "Version pilote en phase de test sur Vercel (API hébergée sur Render Free — le premier chargement peut prendre quelques secondes).",
      en: 'Pilot build in testing phase on Vercel (API hosted on Render Free — initial load may take a few seconds).',
    },
    highlights: {
      fr: [
        'Tableaux de bord pour la direction : présences, résultats scolaires, rapports mensuels et suivi des frais.',
        'Backend multi-tenant sécurisé : FastAPI, PostgreSQL avec Row-Level Security (RLS), Redis et JWT RS256.',
        'Application complète : web React/TypeScript déployé sur Vercel et application mobile Flutter (dépôt privé).',
      ],
      en: [
        'Dashboards for school directors: attendance, student grades, monthly reports, and fee tracking.',
        'Secure multi-tenant backend: FastAPI, PostgreSQL with Row-Level Security (RLS), Redis, and RS256 JWT.',
        'Complete product: React/TypeScript web app on Vercel and Flutter mobile app (private repository).',
      ],
    },
    stack: ['FastAPI', 'PostgreSQL (RLS)', 'Redis', 'React', 'TypeScript', 'Flutter', 'Vercel'],
    liveUrl: 'https://edu-connect-nu-rust.vercel.app/accueil',
    liveLabel: {
      fr: 'Tester sur Vercel (Pilote)',
      en: 'Try on Vercel (Pilot)',
    },
  },
  {
    id: 'mohami',
    title: 'Mohami',
    subtitle: {
      fr: 'Future application IA en préparation — prévue pour novembre 2027',
      en: 'Upcoming AI application in preparation — planned for November 2027',
    },
    category: 'ai-products',
    categoryLabel: { fr: 'Futur produit IA', en: 'Upcoming AI Product' },
    status: { fr: 'Prévu pour novembre 2027 · Dépôt privé', en: 'Planned for November 2027 · Private repo' },
    year: '2027',
    summary: {
      fr: "Nouvelle application en préparation autour de l'IA appliquée, prévue pour novembre 2027. Projet développé sur dépôt privé.",
      en: 'Upcoming applied-AI application planned for November 2027. Developed in a private repository.',
    },
    highlights: {
      fr: [
        'Lancement prévu pour novembre 2027.',
        'En cours de conception sur dépôt privé.',
      ],
      en: [
        'Scheduled for release in November 2027.',
        'Currently in private development.',
      ],
    },
    stack: ['IA Générative', 'Python', 'FastAPI', 'TypeScript'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'auto-entrepreneur',
    role: {
      fr: 'Auto-entrepreneur — Missions Data, IA & Automatisation',
      en: 'Freelance — Data, AI & Automation',
    },
    company: 'Auto-entrepreneur · Freelance',
    period: { fr: 'Fév. 2025 – Présent', en: 'Feb 2025 – Present' },
    bullets: {
      fr: [
        "Petites missions de création de chatbots IA et d'outils RAG pour des clients.",
        "Mise en place d'automatisations avec n8n et connexion d'outils via MCP.",
        "Développement d'APIs FastAPI et de petits prototypes web.",
      ],
      en: [
        'Short freelance missions building AI chatbots and RAG tools for clients.',
        'Built n8n automation workflows and connected tools using MCP.',
        'Built FastAPI backends and small web prototypes.',
      ],
    },
    stack: ['Python', 'IA Générative', 'n8n', 'MCP', 'FastAPI', 'Docker'],
  },
  {
    id: 'mobtic',
    role: {
      fr: 'Stage alterné — Data & Développement',
      en: 'Work-Study Internship — Data & Software Development',
    },
    company: 'Mob&Tic',
    period: { fr: 'Janv. 2026 – Sept. 2026', en: 'Jan 2026 – Sep 2026' },
    bullets: {
      fr: [
        "Traitement de données, scripts d'automatisation et développement de fonctionnalités.",
        'Travail en équipe sur le code, les tests et les livraisons.',
      ],
      en: [
        'Data processing, automation scripts, and feature development.',
        'Worked with the team on coding, testing, and releases.',
      ],
    },
    stack: ['Python', 'SQL', 'APIs REST', 'Data', 'Git'],
  },
  {
    id: 'extranet',
    role: {
      fr: 'Ingénieur Data & IA',
      en: 'Data & AI Engineer',
    },
    company: 'Extranet',
    period: { fr: '2023 – 2025', en: '2023 – 2025' },
    bullets: {
      fr: [
        'Développement de chatbots IA (RAG / GraphRAG) et de modèles Machine Learning en Python.',
        "Création d'APIs FastAPI et d'interfaces web pour utiliser les modèles au quotidien.",
        'Gestion de bases PostgreSQL et déploiement avec Docker.',
      ],
      en: [
        'Built AI chatbots (RAG / GraphRAG) and Python Machine Learning models.',
        'Created FastAPI services and web interfaces to use the models day to day.',
        'Managed PostgreSQL databases and deployed services with Docker.',
      ],
    },
    stack: ['Python', 'IA Générative', 'Scikit-Learn', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'atdd',
    role: {
      fr: 'Ingénieur IA & Data Scientist',
      en: 'AI Engineer & Data Scientist',
    },
    company: 'ATDD',
    period: { fr: '2022 – 2023', en: '2022 – 2023' },
    bullets: {
      fr: [
        'Traitement de textes et données non structurées en Python (NLP).',
        'Mise en place de pipelines RAG et GraphRAG avec Neo4j.',
        'Fine-tuning de modèles Transformers et suivi des résultats.',
        'Création de tableaux de bord pour les équipes métier.',
      ],
      en: [
        'Processed text and unstructured data in Python (NLP).',
        'Built RAG and GraphRAG pipelines with Neo4j.',
        'Fine-tuned Transformer models and tracked evaluation metrics.',
        'Built dashboards for business teams.',
      ],
    },
    stack: ['Python', 'PyTorch', 'GraphRAG', 'Neo4j', 'Hugging Face', 'Transformers', 'SQL'],
  },
  {
    id: 'ecommerce-parttime',
    role: {
      fr: 'Acquisition Digitale & Gestion E-commerce (Temps partiel)',
      en: 'Digital Acquisition & E-commerce Operations (Part-time)',
    },
    company: 'Ferdatti · Chester Home',
    period: { fr: '2020 – 2022', en: '2020 – 2022' },
    bullets: {
      fr: [
        'Gestion de campagnes Meta Ads, suivi des commandes et support client (temps partiel).',
        'Suivi des ventes, des résultats publicitaires et reporting régulier.',
      ],
      en: [
        'Ran Meta Ads campaigns, tracked orders, and handled customer follow-up (part-time).',
        'Tracked sales, ad performance, and regular reporting.',
      ],
    },
    stack: ['Meta Ads', 'Analytics', 'Suivi KPI', 'Reporting', 'E-commerce'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'genai-automation',
    title: { fr: 'IA Générative, Agents & Automatisation', en: 'Generative AI, Agents & Automation' },
    items: [
      'LLMs (OpenAI, Hugging Face)',
      'RAG & GraphRAG',
      'n8n',
      'MCP (Model Context Protocol)',
      'Chatbots IA',
      'NLP & Transformers',
      'Neo4j (Knowledge Graphs)',
      'ChromaDB',
    ],
  },
  {
    id: 'ds-ml',
    title: { fr: 'Data Science & Machine Learning', en: 'Data Science & Machine Learning' },
    items: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-Learn',
      'PyTorch',
      'TensorFlow',
      'Librosa',
      'Modélisation & EDA',
    ],
  },
  {
    id: 'bigdata-db',
    title: { fr: 'Data & Bases de données', en: 'Data & Databases' },
    items: [
      'PostgreSQL (RLS)',
      'SQL / MySQL',
      'MongoDB',
      'Redis',
      'PySpark / Spark',
      'Pipelines d’ingestion',
      'Data Visualization',
      'BI & Reporting',
    ],
  },
  {
    id: 'fullstack',
    title: { fr: 'Développement Logiciel (Plus)', en: 'Software Development (Bonus)' },
    items: [
      'FastAPI',
      'React',
      'Next.js',
      'TypeScript',
      'Vite',
      'Flask',
      'Flutter',
      'Docker & Git',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'esgi',
    degree: {
      fr: 'Mastère / Master 2 — IA & Big Data',
      en: "Master's Degree (M2) — AI & Big Data",
    },
    school: 'ESGI',
    location: { fr: 'Paris, France', en: 'Paris, France' },
    period: { fr: '2025 – 2027', en: '2025 – 2027' },
    status: { fr: 'En cours · Diplôme prévu 2027', en: 'In progress · Expected 2027' },
  },
  {
    id: 'boumerdes',
    degree: {
      fr: "Diplôme d'Ingénieur / Master en Informatique",
      en: "Master's Degree in Computer Science",
    },
    school: 'Université de Boumerdés',
    location: { fr: 'Boumerdés, Algérie', en: 'Boumerdes, Algeria' },
    period: { fr: 'Obtenu en 2021', en: 'Graduated 2021' },
  },
];
