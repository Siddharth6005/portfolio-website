export type ProjectCategory = 'All' | 'Full-Stack' | 'AI & Data' | 'Systems & Cloud';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  summary: string;
  architectureNote: string;
  impactMetric: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  location: string;
  grade: string;
  highlights: string[];
}

export interface SkillGroup {
  index: string;
  category: string;
  description: string;
  items: { name: string; depth: string }[];
}

export interface ExperienceEntry {
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
}

export const PROFILE = {
  name: 'Siddharth Singh',
  role: 'Software & AI Systems Engineer',
  location: 'Bengaluru, India',
  availability: 'Open to full-time roles & product engineering collaborations',
  email: 'singhsiddhu7800611144@gmail.com',
  githubUrl: 'https://github.com/siddharthsingh-dev',
  linkedinUrl: 'https://linkedin.com/in/siddharthsingh-dev',
  portfolioUrl: 'https://siddharthsingh.vercel.app',
  heroHeadline: 'Designing resilient web systems and applied intelligence.',
  heroIntro:
    'I am a computer science graduate and full-stack engineer focused on type-safe web architectures, low-latency distributed backends, and practical AI retrieval interfaces.',
  aboutDetail:
    'Over the past four years I have shipped production software spanning semantic vector search engines, real-time multiplayer canvases, and edge telemetry consoles. I care deeply about predictable performance, clear information hierarchy, and maintainable codebases.',
  portraitSrc: '/src/assets/images/hero_engineer_portrait_1796497340140.jpg',
  portraitAlt: 'Siddharth Singh seated at an oak desk in a sunlit architectural studio',
  metrics: [
    { value: '4+ Years', label: 'Engineering Experience' },
    { value: '14 Shipped', label: 'Production Web & AI Apps' },
    { value: '99.94%', label: 'Measured Service Uptime' },
    { value: '18ms', label: 'Median Edge P95 Latency' },
  ],
};

export const EDUCATION: EducationEntry[] = [
  {
    period: '2020 — 2024',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'National Institute of Technology',
    location: 'India',
    grade: 'CGPA 9.14 / 10.0',
    highlights: [
      'Dean’s Merit List across 6 consecutive semesters with focus on systems engineering.',
      'Relevant Coursework: Distributed Systems, Database Internals, Machine Learning, Compiler Design, Computer Networks.',
      'Undergraduate Capstone: AST-aware hybrid semantic code search engine indexed over 400k source files.',
    ],
  },
  {
    period: '2018 — 2020',
    degree: 'Senior Secondary Education (Class XII, PCM & CS)',
    institution: 'Delhi Public School',
    location: 'India',
    grade: '96.4% Aggregate',
    highlights: [
      'School topper in Computer Science (99/100) and Mathematics (98/100).',
      'Led the student coding society, organizing annual algorithmic hackathons for 300+ participants.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    year: '2025',
    title: 'Google Cloud Certified — Associate Cloud Engineer',
    issuer: 'Google Cloud',
  },
  {
    year: '2024',
    title: 'ICPC Asia West Regionalist — Ranked Top 4%',
    issuer: 'International Collegiate Programming Contest',
  },
  {
    year: '2023',
    title: 'Open Source Contributor — Vite & React Tooling Ecosystem',
    issuer: 'GitHub',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'Languages & Core',
    description: 'Strongly typed application and systems programming foundations.',
    items: [
      { name: 'TypeScript', depth: '4 yrs' },
      { name: 'Python', depth: '4 yrs' },
      { name: 'Go', depth: '2 yrs' },
      { name: 'SQL (PostgreSQL)', depth: '3 yrs' },
      { name: 'C++', depth: '3 yrs' },
    ],
  },
  {
    index: '02',
    category: 'Frontend & UI Craft',
    description: 'Accessible interfaces, responsive layouts, and GPU-accelerated rendering.',
    items: [
      { name: 'React 19 & Next.js', depth: 'Production' },
      { name: 'Vite & Tailwind CSS', depth: 'Production' },
      { name: 'HTML5 Canvas & WebGL', depth: 'Applied' },
      { name: 'Motion & Micro-UX', depth: 'Production' },
      { name: 'WCAG AA Accessibility', depth: 'Standard' },
    ],
  },
  {
    index: '03',
    category: 'Backend & Data Systems',
    description: 'Fault-tolerant APIs, relational modeling, and real-time synchronization.',
    items: [
      { name: 'Node.js & Express', depth: 'Production' },
      { name: 'PostgreSQL & Drizzle ORM', depth: 'Production' },
      { name: 'Redis Streams & Caching', depth: 'Production' },
      { name: 'WebSockets & CRDTs', depth: 'Applied' },
      { name: 'REST & GraphQL APIs', depth: 'Production' },
    ],
  },
  {
    index: '04',
    category: 'AI Engineering & Cloud',
    description: 'Retrieval pipelines, structured LLM outputs, and automated deployments.',
    items: [
      { name: 'Gemini SDK & RAG Pipelines', depth: 'Production' },
      { name: 'pgvector Hybrid Search', depth: 'Applied' },
      { name: 'Vercel Edge & Serverless', depth: 'Production' },
      { name: 'Docker & GitHub Actions', depth: 'Production' },
      { name: 'Linux & Cloud Observability', depth: 'Applied' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vectoratlas',
    index: '01',
    title: 'VectorAtlas',
    subtitle: 'Semantic Codebase & Technical Documentation Engine',
    category: 'AI & Data',
    year: '2026',
    summary:
      'Hybrid dense-vector and BM25 retrieval engine indexing 1.2M+ repository symbols and markdown specs with sub-30ms query latency and inline source citation.',
    architectureNote:
      'Built an AST-aware ingestion worker in Node.js that extracts function signatures before generating Gemini text embeddings stored in PostgreSQL pgvector with HNSW indexing.',
    impactMetric: '28ms median retrieval across 1.2M indexed chunks',
    techStack: ['TypeScript', 'React 19', 'Node.js', 'PostgreSQL', 'pgvector', 'Gemini API', 'Tailwind CSS'],
    liveUrl: 'https://vectoratlas-demo.vercel.app',
    repoUrl: 'https://github.com/siddharthsingh-dev/vectoratlas',
    imageSrc: '/src/assets/images/project_semantic_engine_1796497341366.jpg',
    imageAlt: 'Studio monitor displaying the VectorAtlas semantic search topology graph',
    featured: true,
  },
  {
    id: 'pulseedge',
    index: '02',
    title: 'PulseEdge',
    subtitle: 'Global Edge Deployment & Latency Telemetry Console',
    category: 'Systems & Cloud',
    year: '2025',
    summary:
      'Real-time synthetic probing and regional uptime monitor tracking P50, P95, and P99 response distributions across 18 global edge points of presence.',
    architectureNote:
      'Implemented lightweight Go probe workers streaming signed telemetry frames over Redis Streams into an aggregated React dashboard with instant anomaly thresholds.',
    impactMetric: '18 global regions monitored at 5-second resolution',
    techStack: ['Go', 'TypeScript', 'Next.js', 'Redis Streams', 'PostgreSQL', 'Docker', 'Vercel'],
    liveUrl: 'https://pulseedge-telemetry.vercel.app',
    repoUrl: 'https://github.com/siddharthsingh-dev/pulseedge',
    imageSrc: '/src/assets/images/project_edge_telemetry_1796497341968.jpg',
    imageAlt: 'Aluminum laptop displaying the PulseEdge regional latency dashboard',
  },
  {
    id: 'clearledger',
    index: '03',
    title: 'ClearLedger',
    subtitle: 'Double-Entry Treasury & Cashflow Forecasting Workbench',
    category: 'Full-Stack',
    year: '2025',
    summary:
      'Multi-currency accounting ledger and 12-month cashflow projection workbench enforcing strict atomic double-entry invariants and CSV/OFX bank reconciliation.',
    architectureNote:
      'Designed deterministic integer-cents ledger transactions in PostgreSQL with Drizzle ORM, eliminating floating-point drift across 45,000+ monthly journal entries.',
    impactMetric: '45,000+ monthly ledger entries reconciled with zero drift',
    techStack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS'],
    liveUrl: 'https://clearledger-app.vercel.app',
    repoUrl: 'https://github.com/siddharthsingh-dev/clearledger',
    imageSrc: '/src/assets/images/project_ledger_analytics_1796497342230.jpg',
    imageAlt: 'Ultrawide monitor displaying the ClearLedger financial cashflow table and charts',
  },
  {
    id: 'draftgrid',
    index: '04',
    title: 'DraftGrid',
    subtitle: 'Multiplayer Spatial Architecture & Diagramming Canvas',
    category: 'Full-Stack',
    year: '2024',
    summary:
      'Conflict-free infinite architectural diagramming canvas supporting live multi-user cursor presence, orthogonal connector routing, and instant SVG/JSON export.',
    architectureNote:
      'Combined HTML5 2D Canvas viewport culling with Yjs CRDT state synchronization over WebSockets to sustain 60fps panning with 1,500+ active diagram nodes.',
    impactMetric: '60fps viewport rendering with conflict-free CRDT sync',
    techStack: ['TypeScript', 'Vite', 'HTML5 Canvas', 'Yjs CRDT', 'WebSockets', 'Tailwind CSS'],
    liveUrl: 'https://draftgrid-canvas.vercel.app',
    repoUrl: 'https://github.com/siddharthsingh-dev/draftgrid',
    imageSrc: '/src/assets/images/project_spatial_whiteboard_1796497341655.jpg',
    imageAlt: 'Overhead view of a digital tablet displaying the DraftGrid geometric architecture canvas',
  },
  
  {
    id: 'internship-offer-analyzer',
    index: '05',
    title: 'Fake Internship Offer Analyzer',
    subtitle: 'Internship Offer Analyzer',
    category: 'Full-Stack',
    year: '2026',
    summary: 'A tool to help students identify potentially fake internship offers.',
    architectureNote: 'Web application for analyzing internship offers.',
    impactMetric: 'Internship offer verification',
    techStack: [],
    liveUrl: 'https://fake-internship-offer-analyzer-3p6b.vercel.app/',
    repoUrl: 'https://github.com/shaikashik1611-gif/fake-internship-offer-analyzer-',
    imageSrc: '/src/assets/images/project_spatial_whiteboard_1796497341655.jpg',
    imageAlt: 'Fake Internship Offer Analyzer',
  },

];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: 'Jun 2024 — Present',
    role: 'Software Engineer (Full-Stack & AI Systems)',
    company: 'Kinetix Cloud Systems',
    location: 'Bengaluru, India',
    bullets: [
      'Architected a TypeScript and PostgreSQL semantic indexing pipeline reducing enterprise knowledge lookup time by 62%.',
      'Led the frontend migration to React 19 + Vite, cutting initial bundle payload by 38% and achieving 99 Lighthouse performance.',
      'Built automated CI/CD preview deployments and end-to-end smoke checks across GitHub Actions and Vercel.',
    ],
  },
  {
    period: 'May 2023 — Aug 2023',
    role: 'Software Engineering Intern',
    company: 'FinStack Labs',
    location: 'Remote',
    bullets: [
      'Developed idempotent webhook ingestion endpoints in Node.js and Express processing 12k+ daily payment reconciliation events.',
      'Implemented tabular financial reporting views with keyboard navigation and CSV export for treasury operators.',
    ],
  },
];
