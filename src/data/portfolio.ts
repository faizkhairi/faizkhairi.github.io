export const profile = {
  name: "Faiz Khairi",
  title: "Senior Full-Stack Software Engineer",
  taglines: [
    "Building web systems",
    "Shipping 19 projects across web & mobile",
    "Contributing to nuxt/ui, biome & dify",
    "Integrating AI into products",
    "Leading CI/CD and releases",
  ],
  location: "Kuala Lumpur, Malaysia",
  email: "ifaizkhairi@gmail.com",
  github: "https://github.com/faizkhairi",
  linkedin: "https://www.linkedin.com/in/faizkhairi",
  npm: "https://www.npmjs.com/~faizkhairi",
};

export const about = {
  summary: `Senior full-stack software engineer (TypeScript, Nuxt/Vue, NestJS, MySQL, AWS) who also leads DevOps and infrastructure. I have 4+ years of experience building web systems and hold a Bachelor of IT in Software Engineering (Universiti Kuala Lumpur, 2024). On a government digital platform I laid the team's groundwork: I took over the core codebases, wrote their first CI/CD pipelines and developer guides, and trained the team on Git. I designed, built and lead its integration hub, an API gateway and job engine that links about 10 external systems, and I ran its releases across five environments on AWS. I also deliver in Java/Spring Boot and PHP/Laravel. On my own time I have built 19 projects and published 6 packages (5 npm, 1 PyPI), and I have 15 merged upstream PRs (nuxt/ui, biomejs/biome, langgenius/dify, directus, and others).`,
  highlights: [
    { label: "Years in Production", value: "4+" },
    { label: "Projects Shipped", value: "19" },
    { label: "Published Packages", value: "6" },
    { label: "Merged Upstream PRs", value: "15" },
  ],
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  npmInstall?: string;
  type: "web" | "cli" | "boilerplate" | "infra" | "library" | "mobile";
  featured: boolean;
};

export const projects: Project[] = [
  {
    title: "Interchange",
    description:
      "Vendor-neutral integration platform and API gateway. Partners call one entry point that authenticates them per system, rate-limits and logs every request, while outbound and scheduled work runs from a Postgres job queue with retries, dead letters and alerts. The live demo runs the whole admin console in your browser as Admin, Operator or Viewer.",
    tech: ["Next.js 16", "TypeScript", "Drizzle ORM", "Neon PostgreSQL", "Zod v4", "QStash"],
    githubUrl: "https://github.com/faizkhairi/interchange-demo",
    liveUrl: "https://interchange-livid.vercel.app/demo",
    type: "web",
    featured: true,
  },
  {
    title: "claude-code-blueprint",
    description:
      "Hooks, agents, skills and rules for Claude Code, with an installable guards-only plugin.",
    tech: ["Claude Code", "Bash", "Python", "gitleaks"],
    githubUrl: "https://github.com/faizkhairi/claude-code-blueprint",
    type: "infra",
    featured: true,
  },
  {
    title: "consensus-lab",
    description:
      "Deterministic Raft consensus simulator in the browser: crash servers and partition the network while a live oracle checks every safety property, switch on one of three classic Raft bugs, and let a seeded fuzzer find the failing run and shrink its fault schedule, often to one or two faults.",
    tech: ["TypeScript", "React 19", "Vite", "Web Workers", "fast-check", "Playwright"],
    githubUrl: "https://github.com/faizkhairi/consensus-lab",
    liveUrl: "https://faizkhairi.github.io/consensus-lab/",
    type: "web",
    featured: true,
  },
  {
    title: "ApprovalKit",
    description:
      "Multi-step approval workflow builder: organization-scoped workflows with ANY/ALL approval modes, snapshotted approvers, append-only audit logs, and an in-app inbox for approvers.",
    tech: ["Next.js 16", "Prisma 7", "Neon PostgreSQL", "NextAuth v5", "Zod v4", "Shadcn/ui", "TypeScript"],
    githubUrl: "https://github.com/faizkhairi/approvalworkflow",
    type: "web",
    featured: true,
  },
  {
    title: "Invoicify",
    description:
      "Invoice & billing system for Malaysian freelancers and SMEs. Supports SSM/SST registration, sequential invoice numbering in atomic DB transactions, partial payments, server-side PDF generation, and revenue dashboard.",
    tech: ["Next.js 16", "Prisma 7", "Neon PostgreSQL", "NextAuth v5", "React PDF", "Shadcn/ui", "Zod v4", "TypeScript"],
    liveUrl: "https://invoicify-chi.vercel.app",
    githubUrl: "https://github.com/faizkhairi/invoicify",
    type: "web",
    featured: true,
  },
  {
    title: "AI Code Reviewer",
    description:
      "AI code review tool. Paste code for a streaming review with your own OpenAI or Anthropic key, or try demo mode without one. Supports GPT-4o and Claude Sonnet with 4 review types across 19 languages. The repo also includes a GitHub App that reviews pull requests with GPT-4o.",
    tech: ["Next.js 16", "GitHub App", "Prisma 7", "Neon PostgreSQL", "NextAuth v5", "QStash", "Vercel AI SDK", "TypeScript"],
    liveUrl: "https://ai-code-reviewer-two-pi.vercel.app",
    githubUrl: "https://github.com/faizkhairi/ai-code-reviewer",
    type: "web",
    featured: true,
  },
  {
    title: "Short URL",
    description:
      "URL shortener with click analytics, QR code generation and a dashboard.",
    tech: ["Next.js 16", "Prisma 7", "Neon PostgreSQL", "Recharts", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/faizkhairi/short-url",
    type: "web",
    featured: true,
  },
  {
    title: "Repo Insights",
    description:
      "GitHub repository visualization tool showing commit patterns, language breakdown, and contributor stats with optional OAuth for increased rate limits.",
    tech: ["Next.js 16", "Auth.js v5", "SWR", "Recharts", "GitHub API", "TypeScript"],
    liveUrl: "https://repo-insights-mu.vercel.app",
    githubUrl: "https://github.com/faizkhairi/repo-insights",
    type: "web",
    featured: true,
  },
  {
    title: "Recipe Explorer",
    description:
      "Recipe browsing app with search, category filtering, and favorites. Graceful fallbacks with sample recipes when the API is unavailable.",
    tech: ["Next.js 15", "React Query v5", "TheMealDB API", "Tailwind CSS", "Vitest"],
    liveUrl: "https://recipe-explorer-five.vercel.app",
    githubUrl: "https://github.com/faizkhairi/recipe-explorer",
    type: "web",
    featured: true,
  },
  {
    title: "dev-dashboard",
    description:
      "Personal developer command center: GitHub contribution heatmap (GraphQL), npm download trends, and Vercel deployment status, with server-side token proxying so secrets never reach the client.",
    tech: ["Nuxt 3", "Vue 3", "ApexCharts", "Pinia", "GitHub GraphQL", "TypeScript"],
    liveUrl: "https://dev-dashboard-weld.vercel.app",
    githubUrl: "https://github.com/faizkhairi/dev-dashboard",
    type: "web",
    featured: true,
  },
  {
    title: "loadtest-cli",
    description:
      "CLI tool for benchmarking HTTP endpoints with concurrent requests, latency percentiles (p50/p95/p99), and HTML reports.",
    tech: ["TypeScript", "Commander.js", "Node fetch", "Chart.js", "chalk"],
    githubUrl: "https://github.com/faizkhairi/loadtest-cli",
    npmInstall: "npm i -g @faizkhairi/loadtest-cli",
    type: "cli",
    featured: true,
  },
  {
    title: "migra-cli",
    description:
      "Database migration management CLI with per-migration transactions, rollback, a destructive-statement gate, a MySQL lint for locking ALTER TABLE operations, SQL templates, and multi-database support.",
    tech: ["TypeScript", "Commander.js", "Knex.js", "SQLite", "PostgreSQL", "MySQL"],
    githubUrl: "https://github.com/faizkhairi/migra-cli",
    npmInstall: "npm i -g @faizkhairi/migra-cli",
    type: "cli",
    featured: true,
  },
  {
    title: "envguard",
    description:
      "Audits environment variables: finds missing, unused, undocumented and empty ones.",
    tech: ["TypeScript", "Node.js", "Zero Dependencies"],
    githubUrl: "https://github.com/faizkhairi/envguard",
    npmInstall: "npm i -g @faizkhairi/envguard",
    type: "cli",
    featured: true,
  },
  {
    title: "dev-companion",
    description:
      "Developer toolkit for mobile that works offline (the HTTP client needs a network): HTTP client, JSON formatter, base64/URL encoding, SHA hashing, regex tester, timestamp converter, and color tools.",
    tech: ["Expo 54", "React Native", "NativeWind", "Gluestack UI", "Zustand", "TypeScript"],
    githubUrl: "https://github.com/faizkhairi/dev-companion",
    type: "mobile",
    featured: true,
  },
  {
    title: "fetch-backoff",
    description:
      "Zero-dependency fetch wrapper with retry for idempotent methods, exponential backoff, jitter, 202 polling and per-request timeouts.",
    tech: ["TypeScript", "Vitest", "tsup", "Zero Dependencies"],
    githubUrl: "https://github.com/faizkhairi/fetch-backoff",
    npmInstall: "npm install fetch-backoff",
    type: "library",
    featured: true,
  },
  {
    title: "flatfile-js",
    description:
      "Zero-dependency schema-first parser and generator for pipe/comma/tab-delimited flat files with type coercion, validation, streaming support, and UTC date handling.",
    tech: ["TypeScript", "Vitest", "tsup", "Zero Dependencies"],
    githubUrl: "https://github.com/faizkhairi/flatfile-js",
    npmInstall: "npm install @faizkhairi/flatfile-js",
    type: "library",
    featured: true,
  },
  {
    title: "file2md",
    description:
      "PDF and DOCX to clean, grep-friendly Markdown converter. Full CLI with single-file, batch, and web server modes. Drag-and-drop web UI, table extraction, paragraph reflow, scanned PDF detection.",
    tech: ["Python 3.11+", "FastAPI", "PyMuPDF", "Click", "pytest", "mypy", "Ruff"],
    liveUrl: "https://file2md.onrender.com",
    githubUrl: "https://github.com/faizkhairi/file2md",
    npmInstall: "pip install file2md",
    type: "cli",
    featured: true,
  },
  {
    title: "Microservices Demo",
    description:
      "Reference implementation of microservices patterns with 7 NestJS services including an API gateway, BullMQ job queues, Kafka events, and Docker Compose orchestration.",
    tech: ["NestJS", "Prisma", "PostgreSQL", "Redis", "Kafka", "Docker", "BullMQ"],
    githubUrl: "https://github.com/faizkhairi/microservices-demo",
    type: "infra",
    featured: false,
  },
  {
    title: "db-patterns-demo",
    description:
      "NestJS + Prisma database engineering patterns: indexing, N+1 queries, transactions, connection pooling, query plans, backups, read replicas.",
    tech: ["NestJS", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/faizkhairi/db-patterns-demo",
    type: "infra",
    featured: false,
  },
];

export type Skill = {
  category: string;
  items: string[];
};

export const skills: Skill[] = [
  {
    category: "Frontend",
    items: ["Next.js", "React 19", "Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Recharts", "SWR", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["NestJS", "Node.js", "Express.js", "Python", "FastAPI", "PHP", "Laravel", "Java", "Spring Boot", "WordPress", "RESTful APIs", "BullMQ", "Socket.IO"],
  },
  {
    category: "AI / ML",
    items: ["Vercel AI SDK", "OpenAI API", "Claude Sonnet", "Self-hosted vLLM", "RAG", "Streaming responses", "Prompt design"],
  },
  {
    category: "Database",
    items: ["Prisma (v6 & v7)", "PostgreSQL", "MySQL", "Redis", "SQLite", "Knex.js", "Neon Serverless", "Database Design"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Podman", "AWS (ECS, EC2, ECR, CloudFormation)", "Infrastructure as Code", "Vercel", "GitHub Actions", "Gitea Actions", "CI/CD", "Nginx", "Linux"],
  },
  {
    category: "Architecture",
    items: ["API Gateway", "System Design", "API Design", "Serverless", "Service Integration", "OAuth / RBAC"],
  },
  {
    category: "Developer Tools",
    items: ["CLI Development", "npm Publishing", "PyPI Publishing", "Load Testing", "Database Migrations", "Git", "VS Code"],
  },
  {
    category: "Testing & QA",
    items: ["Vitest", "React Testing Library", "Playwright", "JUnit", "PHPUnit", "Unit Testing", "Integration Testing", "API Testing"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    role: "Software Developer (Full-Stack & DevOps Lead)",
    company: "Datascience Sdn. Bhd.",
    period: "Jun 2025 - Present",
    location: "Malaysia",
    description:
      "Full-stack and DevOps lead on a government digital management platform (10 services, 5 environments), alongside AIDevX, an AI-assisted SDLC product.",
    achievements: [
      "Designed and built the integration hub (Nuxt 4, Prisma, BullMQ) as lead developer: an API gateway and job engine linking the core platform to about 10 external systems, with per-partner auth and rate limits, plus queued jobs with retries and dead-letter queues. In production since Aug 2026",
      "Led development of the complaint-handling workflow (NestJS, Nuxt, Prisma, MySQL) across officer, field and supervisor roles, with role-based dashboards and the notification backend (Socket.IO, email, SMS, WhatsApp)",
      "Co-built the clickable prototype, then took over the core NestJS and Nuxt codebases and laid the groundwork the team built on: the first CI/CD pipelines, the frontend Docker setup, developer guides, shared patterns and worked examples",
      "Owned CI/CD and releases for 10 services across 5 environments with Gitea Actions; codified the production AWS ECS stacks (EC2 launch type) as CloudFormation with drift checks and automated deploys, then trained the in-house DevOps team to run them",
      "Reviewed the team's pull requests and trained engineers on the Git workflow",
      "Led security hardening of the self-hosted Git server and AWS accounts",
      "Cut slow listing endpoints from about 20 s to under 100 ms by rewriting MySQL queries and adding an index",
      "AIDevX: deployed a self-hosted LLM stack (vLLM) on a client GPU server with a Podman CD pipeline; React, Vite, LLM + RAG",
    ],
    tech: ["Nuxt 3", "Nuxt 4", "Vue 3", "NestJS", "Prisma", "MySQL", "Redis", "BullMQ", "Socket.IO", "Docker", "Gitea Actions", "AWS ECS", "CloudFormation", "TypeScript"],
  },
  {
    role: "Open Source Contributor",
    company: "Personal Projects",
    period: "Jan 2026 - Present",
    location: "Remote",
    description:
      "Side projects and upstream contributions on my own time: web apps, a mobile app, and published npm and PyPI packages.",
    achievements: [
      "Shipped 19 projects: web apps, mobile app, npm/PyPI packages",
      "Published 6 packages to npm + PyPI registries (3 CLIs, 2 JS libraries, 1 Python package)",
      "Contributed 15 merged PRs across 11 open-source repos: nuxt/ui (×2), biomejs/biome (×2), nusmods (×2), langgenius/dify, directus/directus, wevm/wagmi, microsoft/physical-ai-toolchain, eslint-stylistic, and others",
      "CI-tested public starters: Spring Boot + Vue (Java 25, Spring Security, JUnit 5, Testcontainers) and Laravel + Vue (Inertia, Sanctum, PHPUnit, PHPStan, Playwright)",
      "Built multi-provider AI code review system (OpenAI + Claude) with streaming output",
      "Set up CI for the packages and starters, and tag-based npm release workflows, using GitHub Actions",
    ],
    tech: ["Next.js", "React 19", "Vercel AI SDK", "Prisma ORM", "Auth.js", "TypeScript", "Rust", "Vitest", "GitHub Actions"],
  },
  {
    role: "Executive Officer (Contract)",
    company: "Akademi Kenegaraan Malaysia",
    period: "Feb 2025 - May 2025",
    location: "Putrajaya",
    description:
      "Contract role at a government academy under the Prime Minister's Office.",
    achievements: [
      "Planned and coordinated national training programs across states (facilitators, speakers, secretariat)",
      "Advised requirements for an internal camp-booking web application; wrote program documentation and stakeholder reports",
    ],
    tech: ["Requirements Analysis", "Program Coordination", "Documentation"],
  },
  {
    role: "Web Engineer (Own Business, Contract Projects)",
    company: "Atiera Technology Enterprise",
    period: "Sep 2024 - May 2025",
    location: "Remote",
    description:
      "Bid for and delivered client contracts through my own business for a multi-resort hospitality client.",
    achievements: [
      "Built the booking engine (Laravel, PHP, MySQL) with real-time availability and automated booking confirmations",
      "Integrated the Billplz payment gateway for secure online checkout",
      "Managed and extended the client's WordPress site",
    ],
    tech: ["PHP", "Laravel", "MySQL", "WordPress", "JavaScript", "Billplz API"],
  },
  {
    role: "Software Developer Intern",
    company: "PSI Incontrol Sdn. Bhd.",
    period: "Mar 2024 - Jul 2024",
    location: "Sungai Buloh, Selangor",
    description:
      "Contributed to internal web application development using enterprise Java technologies, enhancing department efficiency.",
    achievements: [
      "Developed internal web apps using Java, Spring Boot, and Vue.js",
      "Implemented WBS sequences to improve project tracking for Project Department",
      "Maintained and optimized existing applications with bug fixes and enhancements",
      "Participated in code reviews and wrote documentation",
    ],
    tech: ["Java", "Spring Boot", "Vue.js", "HTML", "CSS", "Git"],
  },
  {
    role: "Freelance Web Developer (Own Business, Part-Time)",
    company: "Atiera Technology Enterprise",
    period: "Sep 2018 - Mar 2023",
    location: "Remote",
    description:
      "Part-time client websites through my own business, alongside studies and other work.",
    achievements: [
      "Shipped an Islamic academy site with online student registration (2022) and a furniture-company landing page with a customizable checkout and online payment (2021)",
      "Built an awareness and event landing page for International Autism Children Malaysia (2018)",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Online Payments"],
  },
  {
    role: "Web Developer / Technician Officer (Part-Time, alongside HND)",
    company: "Bayam Teknologi",
    period: "Feb 2016 - Jun 2018",
    location: "Selangor (Hybrid)",
    description:
      "Early career role combining web development with IT operations, delivering websites for corporate and client projects.",
    achievements: [
      "Designed, developed, and hosted responsive websites for corporate clients",
      "Built Hostel Management System for Kolej Profesional MARA Beranang",
      "Developed College Management System for Kolej MARA Seremban",
      "Runner-Up at Malaysia Developers Day (MYDD) 2016, Big Data & IoT",
    ],
    tech: ["PHP", "HTML", "CSS", "JavaScript", "MySQL", "WordPress"],
  },
];
