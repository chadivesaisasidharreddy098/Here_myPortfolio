/**
 * Personal Tech, AI & Cloud Portfolio Data Layer
 * Populated directly from Sasidhar_Resume (1).pdf + latest CTIaaS project.
 */

export type BuildStatus = 'Active' | 'Experimenting' | 'Designing' | 'Queued' | 'Paused';

export interface FocusDomain {
  id: string;
  code: string;
  title: string;
  shortLabel: string;
  axis: string;
  coords: { x: number; y: number };
  headline: string;
  summary: string;
  capabilities: string[];
  tools: string[];
  relatedWork: { label: string; to: string }[];
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  discipline: 'Agentic AI & Security' | 'MuleSoft & FinTech API' | 'Product & Well-Being';
  year: string;
  status: 'Ongoing' | 'In Progress' | 'Completed';
  visualTone: 'monograph' | 'blueprint' | 'editorial';
  tagline: string;
  objective: string;
  problemStatement: string;
  proposedSolution: string;
  architectureSummary: string;
  stack: string[];
  githubUrl: string;
  githubPlaceholder?: boolean;
  dedicatedRoute?: string;
  deliverables: string[];
  futureImprovements: string[];
}

export type TechCategoryId =
  | 'programming'
  | 'ai'
  | 'agentic'
  | 'backend'
  | 'database'
  | 'security'
  | 'devops'
  | 'integration'
  | 'cloud'
  | 'soft';

export interface TechTool {
  name: string;
  category: TechCategoryId;
  usage: string;
  status: 'Verified' | 'Active' | 'Exploring';
}

export interface TechCategory {
  id: TechCategoryId;
  index: string;
  label: string;
  summary: string;
}

export interface EducationRecord {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  period: string;
  grade: string;
  status: 'Ongoing' | 'Completed';
  highlight: string;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: string;
  highlights: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  phase: string;
  title: string;
  institution: string;
  description: string;
  status: 'Current' | 'Completed' | 'Future';
}

export interface BuildingItem {
  id: string;
  code: string;
  title: string;
  stream: string;
  status: BuildStatus;
  summary: string;
  updatedLabel: string;
  link?: string;
}

export interface CredentialItem {
  id: string;
  index: string;
  type: 'Certification' | 'Workshop' | 'Seminar' | 'Webinar';
  title: string;
  issuer: string;
  date: string;
  detail: string;
}

export const identity = {
  fullName: 'Sai Sasidhar Reddy Chadive',
  shortBrand: 'Sai Sasidhar',
  monogram: 'SC',
  tagline: 'Personal Portfolio',
  heroStatement: 'Curiosity builds. AI empowers. Code transforms.',
  subtitle: 'MCA (Generative AI) · AI, Cloud & API Developer',
  degree: 'Master of Computer Applications (MCA)',
  specialization: 'Generative AI',
  university: 'SRM University, Chennai',
  location: 'Chennai, Tamil Nadu, India',
  expectedGraduation: 'May 2027',
  statusLine: '1st Year CGPA 8.80 · Building CTIaaS & FintechAPI · Open to Internships & Roles',
  photoPath: './profile-photo.jpg',
  email: 'sasidharacc@gmail.com',
  phone: '+91 98492 75974',
  summary:
    'MCA (Generative AI) student and entry-level technology developer with a strong foundation in Python, AWS cloud computing, MuleSoft integration, and secure API engineering. Certified by IBM, Google, Infosys Springboard, and LinkedIn Learning, with AICTE & Google AI/ML internship experience and active builds in agentic cybersecurity and fintech backend systems.',
  profiles: {
    github: {
      label: 'GitHub',
      handle: 'github.com/chadivesaisasidharreddy098',
      url: 'https://github.com/chadivesaisasidharreddy098',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/chadivessr',
      url: 'https://www.linkedin.com/in/chadivessr',
    },
  },
  about: {
    pullQuote:
      'Good software turns complex ideas—from AI agents to financial APIs—into systems that are clear, secure, and dependable.',
    paragraphs: [
      'I am pursuing a Master of Computer Applications (MCA) specializing in Generative AI at SRM University, Chennai (2025–2027, 1st Year CGPA: 8.80), after completing my BCA in Augmented Reality & Virtual Reality (AR/VR) from Mohan Babu University (2022–2025, CGPA: 8.38).',
      'Backed by certifications from IBM, Google, Infosys Springboard, and LinkedIn Learning—plus a 10-week AI-ML Virtual Internship with AICTE & Google for Developers—I focus on turning modern AI, cloud, and integration tools into practical, working applications.',
      'Right now, I am building two flagship projects: CTIaaS, an agentic AI system for automated cyber threat intelligence, and FintechAPI, a secure payment and transaction backend built with MuleSoft, RAML 1.0, MySQL, JWT, RBAC, and BCrypt.',
    ],
    pillars: [
      {
        label: 'Postgraduate',
        value: 'MCA (Generative AI), SRM University, Chennai · 1st Year CGPA 8.80 (2025–2027)',
      },
      {
        label: 'Undergraduate',
        value: 'BCA (AR/VR), Mohan Babu University · CGPA 8.38 (2022–2025)',
      },
      {
        label: 'Internship',
        value: 'AI-ML Virtual Internship (10 Weeks) — AICTE & Google for Developers',
      },
      {
        label: 'Current Focus',
        value: 'CTIaaS (Agentic AI Security) · FintechAPI (MuleSoft & RESTful APIs)',
      },
    ],
  },
  education: [
    {
      id: 'mca',
      degree: 'Master of Computer Applications (MCA)',
      specialization: 'Generative AI',
      institution: 'SRM University, Chennai',
      period: '2025 — May 2027 (Ongoing)',
      grade: '1st Year CGPA: 8.80',
      status: 'Ongoing',
      highlight: 'Specialization in Generative AI · Major Project: CTIaaS',
    },
    {
      id: 'bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      specialization: 'Augmented Reality & Virtual Reality (AR/VR)',
      institution: 'Mohan Babu University',
      period: '2022 — 2025',
      grade: 'CGPA: 8.38',
      status: 'Completed',
      highlight: 'Specialization in AR/VR · Project: Holistic Fit (2024)',
    },
  ] satisfies EducationRecord[],
  experience: [
    {
      id: 'aicte-aiml',
      role: 'AI-ML Virtual Internship',
      organization: 'National Internship Portal — AICTE & Google for Developers (Ministry of Education)',
      duration: '10 Weeks',
      type: 'Virtual Internship',
      highlights: [
        'Completed a structured virtual internship covering machine learning fundamentals and AI concepts.',
        'Worked on real-world problem statements, strengthening applied AI and data-analysis skills.',
        'Collaborated with peers on AI-driven projects following industry-oriented workflows.',
      ],
    },
  ] satisfies ExperienceRecord[],
};

export const focusDomains: FocusDomain[] = [
  {
    id: 'generative-ai',
    code: '01',
    title: 'Generative AI',
    shortLabel: 'GenAI',
    axis: 'LLMs & Practical Apps',
    coords: { x: 50, y: 18 },
    headline: 'Building grounded AI applications that solve real problems.',
    summary:
      'From local open-weight models via Ollama to retrieval pipelines with LangChain and Hugging Face, I build practical Generative AI workflows focused on structured, reliable outputs.',
    capabilities: [
      'Local LLM execution & prototyping with Ollama',
      'Prompt chains & RAG pipelines via LangChain',
      'Working with open-weight models from Hugging Face',
      'Enterprise AI foundations (IBM & LinkedIn Learning certified)',
    ],
    tools: ['Ollama', 'LangChain', 'Hugging Face', 'Python'],
    relatedWork: [
      { label: 'View CTIaaS', to: '/ctiaas' },
      { label: 'All Projects', to: '/projects' },
    ],
  },
  {
    id: 'agentic-ai',
    code: '02',
    title: 'Agentic AI',
    shortLabel: 'Agentic',
    axis: 'Stateful Automation',
    coords: { x: 82, y: 36 },
    headline: 'Autonomous workflows with guardrails, tools, and clear state.',
    summary:
      'I build multi-step AI agents using LangGraph and CrewAI that can call external APIs, validate outputs, track state, and hand off clean results to users or downstream services.',
    capabilities: [
      'Stateful agent graphs & routing with LangGraph',
      'Role-based task workflows using CrewAI',
      'Tool-calling pipelines connected to real REST APIs',
      'Retry handling & human review checkpoints',
    ],
    tools: ['LangGraph', 'CrewAI', 'FastAPI', 'Python'],
    relatedWork: [
      { label: 'CTIaaS Workflow', to: '/ctiaas' },
      { label: 'Technical Skills', to: '/#skills' },
    ],
  },
  {
    id: 'multi-agent-systems',
    code: '03',
    title: 'Multi-Agent Systems',
    shortLabel: 'Multi-Agent',
    axis: 'Pipeline Coordination',
    coords: { x: 76, y: 74 },
    headline: 'Breaking complex problems across specialized collaborating agents.',
    summary:
      'In CTIaaS, separate agents handle ingestion, indicator extraction, reputation enrichment, correlation, and report synthesis—keeping each stage modular, testable, and easy to debug.',
    capabilities: [
      'Orchestrator-worker system design',
      'Structured JSON handoffs between agents',
      'Combining deterministic checks with LLM reasoning',
      'Clear per-stage logging and traceability',
    ],
    tools: ['LangGraph', 'CrewAI', 'LangChain', 'MySQL'],
    relatedWork: [
      { label: 'Explore CTIaaS', to: '/ctiaas' },
    ],
  },
  {
    id: 'cybersecurity',
    code: '04',
    title: 'Cybersecurity',
    shortLabel: 'Security',
    axis: 'Threat Intel & API Security',
    coords: { x: 34, y: 80 },
    headline: 'Security from both defensive threat intel and backend protection.',
    summary:
      'I work on both sides of practical security: enriching cyber threat indicators using Wazuh, VirusTotal, and AbuseIPDB in CTIaaS, and securing APIs with JWT, RBAC, and BCrypt in FintechAPI.',
    capabilities: [
      'Threat indicator enrichment via VirusTotal & AbuseIPDB',
      'Security monitoring & telemetry concepts with Wazuh',
      'JWT authentication & role-based access control (RBAC)',
      'Password hashing & credential security with BCrypt',
    ],
    tools: ['Wazuh', 'VirusTotal', 'AbuseIPDB', 'JWT', 'RBAC', 'BCrypt'],
    relatedWork: [
      { label: 'CTIaaS Project', to: '/ctiaas' },
      { label: 'FintechAPI Project', to: '/projects/fintech-api' },
    ],
  },
  {
    id: 'api-engineering',
    code: '05',
    title: 'API & Integration',
    shortLabel: 'APIs',
    axis: 'MuleSoft & Backends',
    coords: { x: 16, y: 46 },
    headline: 'Clean, contract-first backends that connect systems seamlessly.',
    summary:
      'Using MuleSoft, RAML 1.0, FastAPI, and RESTful API design backed by MySQL, I build secure, integration-ready services for both fintech payment flows and AI applications.',
    capabilities: [
      'MuleSoft Integration & API-led connectivity',
      'Contract-first specs with RAML 1.0',
      'FastAPI & RESTful backend development',
      'Relational database modeling in MySQL',
    ],
    tools: ['MuleSoft', 'RAML 1.0', 'FastAPI', 'REST APIs', 'MySQL'],
    relatedWork: [
      { label: 'FintechAPI Case Study', to: '/projects/fintech-api' },
      { label: 'All Projects', to: '/projects' },
    ],
  },
  {
    id: 'cloud-computing',
    code: '06',
    title: 'Cloud & DevOps',
    shortLabel: 'Cloud',
    axis: 'AWS, Azure & Docker',
    coords: { x: 28, y: 20 },
    headline: 'Shipping clean, containerized services ready for the cloud.',
    summary:
      'I combine AWS Cloud Computing fundamentals, Microsoft Azure exploration, Docker containers, and Git workflows to take projects from local development to reliable deployment.',
    capabilities: [
      'AWS Cloud Computing core services',
      'Microsoft Azure & AI platform exploration',
      'Docker containerization for APIs & tools',
      'Version control & collaboration via Git & GitHub',
    ],
    tools: ['AWS', 'Azure', 'Docker', 'Git'],
    relatedWork: [
      { label: 'Resume / CV', to: '/resume' },
    ],
  },
];

export const ctiaasDeepDive = {
  title: 'Agentic AI-Powered Cyber Threat Intelligence as a Service (CTIaaS)',
  shortTitle: 'CTIaaS',
  status: 'In Progress' as const,
  type: 'Flagship MCA Project',
  institution: 'SRM University, Chennai',
  timeline: 'In Progress · Expected March 2027',
  githubUrl: 'https://github.com/chadivesaisasidharreddy098',
  objective:
    'Build a modular multi-agent system that takes raw security alerts and threat feeds and turns them into structured, enriched, actionable Cyber Threat Intelligence served through a clean API.',
  problemStatement:
    'Security teams deal with massive volumes of alerts and unstructured advisories every day. Manual triage is slow and exhausting, while a single generic LLM prompt lacks real reputation lookups, structured validation, and reliable evidence tracking.',
  proposedSolution:
    'CTIaaS splits the pipeline across six specialized agents coordinated by LangGraph. Incoming events are normalized, indicators (IPs, domains, hashes, CVEs) are extracted and checked against VirusTotal and AbuseIPDB, context is correlated alongside Wazuh telemetry and stored in MySQL, and structured briefings are delivered over FastAPI and REST APIs with human review in the loop.',
  agents: [
    {
      code: 'A0',
      name: 'Orchestrator Agent',
      layer: 'Control Plane',
      tool: 'LangGraph',
      role: 'Routes incoming jobs, manages shared graph state, handles retries, and pauses for human review when needed.',
    },
    {
      code: 'A1',
      name: 'Ingestion & Normalization Agent',
      layer: 'Intake',
      tool: 'Python · FastAPI',
      role: 'Collects alerts and unstructured reports (including Wazuh-style event payloads) and normalizes them into clean JSON records.',
    },
    {
      code: 'A2',
      name: 'IOC Extraction Agent',
      layer: 'Parsing',
      tool: 'Ollama / LangChain',
      role: 'Extracts IPs, domains, hashes, URLs, and CVEs using deterministic validation paired with structured LLM extraction.',
    },
    {
      code: 'A3',
      name: 'Enrichment Agent',
      layer: 'Context',
      tool: 'VirusTotal · AbuseIPDB',
      role: 'Queries external reputation feeds and attaches risk scores, metadata, and timestamps.',
    },
    {
      code: 'A4',
      name: 'Correlation Agent',
      layer: 'Analysis',
      tool: 'CrewAI · MySQL',
      role: 'Connects recurring indicators across stored events to highlight related patterns and cut duplicate alert noise.',
    },
    {
      code: 'A5',
      name: 'Reporting Agent',
      layer: 'Delivery',
      tool: 'LangChain · REST API',
      role: 'Produces concise, source-cited threat summaries ready for analyst review and downstream API consumers.',
    },
  ],
  stackGroups: [
    { label: 'Core & Models', items: ['Python', 'Ollama', 'LangChain', 'Hugging Face'] },
    { label: 'Agentic Layer', items: ['LangGraph', 'CrewAI'] },
    { label: 'Security & Feeds', items: ['Wazuh', 'VirusTotal', 'AbuseIPDB'] },
    { label: 'API & Database', items: ['FastAPI', 'REST APIs', 'MySQL'] },
    { label: 'Packaging & Cloud', items: ['Git', 'Docker', 'AWS', 'Azure'] },
  ],
  progress: [
    { phase: '01', title: 'Architecture & Threat Workflow Planning', state: 'In Progress' as const, note: 'Mapping end-to-end alert flow, agent responsibilities, and security boundaries.' },
    { phase: '02', title: 'Multi-Agent Graph & Data Schemas', state: 'In Progress' as const, note: 'Designing LangGraph state transitions, IOC schemas, and API contracts.' },
    { phase: '03', title: 'Enrichment Tool Integrations', state: 'Planned' as const, note: 'Wiring FastAPI intake with VirusTotal, AbuseIPDB, and Wazuh event formats.' },
    { phase: '04', title: 'Correlation, MySQL Persistence & Reporting', state: 'Planned' as const, note: 'Storing enriched records and generating source-cited summaries.' },
    { phase: '05', title: 'Testing, Docker Packaging & Demo', state: 'Planned' as const, note: 'Containerizing services and completing final deployment & demo.' },
  ],
  screenshots: [
    { label: 'Dashboard View', note: 'Screenshot slot — coming as UI completes.' },
    { label: 'Agent Pipeline Run', note: 'Screenshot slot — LangGraph / CrewAI trace.' },
    { label: 'Enriched Threat Brief', note: 'Screenshot slot — structured JSON & summary output.' },
  ],
  futureImprovements: [
    'MuleSoft API-led connectors for seamless enterprise SIEM integration.',
    'Hardening against indirect prompt injection in untrusted external threat feeds.',
    'Hybrid local-cloud routing balancing privacy (Ollama) with heavier reasoning models.',
    'Automated test suites validating extraction accuracy and latency.',
  ],
};

export const projectsLab: ProjectCaseStudy[] = [
  {
    slug: 'ctiaas',
    index: '01',
    title: 'Agentic AI-Powered Cyber Threat Intelligence as a Service (CTIaaS)',
    shortTitle: 'CTIaaS',
    discipline: 'Agentic AI & Security',
    year: 'In Progress · Est. March 2027',
    status: 'In Progress',
    visualTone: 'monograph',
    tagline:
      'Flagship MCA project: a multi-agent AI pipeline turning raw security alerts and threat feeds into enriched, actionable cyber threat intelligence.',
    objective: ctiaasDeepDive.objective,
    problemStatement: ctiaasDeepDive.problemStatement,
    proposedSolution: ctiaasDeepDive.proposedSolution,
    architectureSummary:
      'LangGraph Orchestrator coordinating ingestion, IOC extraction, VirusTotal/AbuseIPDB enrichment, Wazuh correlation, MySQL storage, and FastAPI delivery.',
    stack: ['Python', 'LangGraph', 'CrewAI', 'LangChain', 'Ollama', 'FastAPI', 'MySQL', 'Wazuh', 'VirusTotal', 'AbuseIPDB', 'Docker'],
    githubUrl: 'https://github.com/chadivesaisasidharreddy098',
    dedicatedRoute: '/ctiaas',
    deliverables: [
      'Modular 6-agent workflow & state graph',
      'Enrichment API connectors & FastAPI service layer',
      'Dockerized demo & full documentation (Expected March 2027)',
    ],
    futureImprovements: ctiaasDeepDive.futureImprovements,
  },
  {
    slug: 'fintech-api',
    index: '02',
    title: 'FintechAPI — FinTech Payment & Transaction Management API',
    shortTitle: 'FintechAPI',
    discipline: 'MuleSoft & FinTech API',
    year: 'In Progress',
    status: 'In Progress',
    visualTone: 'blueprint',
    tagline:
      'Secure payment workflows and transaction management backend built with MuleSoft, RAML 1.0, REST APIs, MySQL, JWT, RBAC, and BCrypt.',
    objective:
      'Build an integration-oriented fintech API focused on secure payment workflows, clean transaction operations, and dependable backend architecture.',
    problemStatement:
      'Payment and transaction APIs demand strict API contracts, verified identity, granular role permissions, and strong password hashing before connecting to downstream apps.',
    proposedSolution:
      'Designed around RESTful API best practices and MuleSoft integration using RAML 1.0 for contract-first design, MySQL for transaction storage, JWT authentication, role-based access control (RBAC), and BCrypt password security.',
    architectureSummary:
      'RAML 1.0 Contract → MuleSoft Integration Flows → JWT & RBAC Guard → BCrypt Credential Layer → MySQL Transaction Store.',
    stack: ['MuleSoft', 'RAML 1.0', 'REST APIs', 'MySQL', 'JWT', 'RBAC', 'BCrypt'],
    githubUrl: 'https://github.com/chadivesaisasidharreddy098',
    deliverables: [
      'Contract-first RAML 1.0 API specification',
      'Secured payment & transaction endpoints with JWT & RBAC',
      'MySQL transaction schema & BCrypt credential hashing',
    ],
    futureImprovements: [
      'Add rate-limiting policies, API analytics, and automated integration tests.',
      'Deploy sample environments on AWS / MuleSoft CloudHub.',
    ],
  },
  {
    slug: 'holistic-fit',
    index: '03',
    title: 'Holistic Fit: Task-Based Reward System for Physical & Mental Well-Being',
    shortTitle: 'Holistic Fit',
    discipline: 'Product & Well-Being',
    year: '2024',
    status: 'Completed',
    visualTone: 'editorial',
    tagline:
      'User-centric app concept uniting physical fitness and mental wellness with daily activity tracking and gamified rewards.',
    objective:
      'Make daily physical and mental wellness habits engaging and consistent through structured tracking and rewarding feedback.',
    problemStatement:
      'Most wellness apps separate fitness tracking from mental well-being or struggle to keep users motivated past the first few weeks.',
    proposedSolution:
      'Designed a unified platform concept pairing daily activity tasks across mind and body with gamified reward loops to encourage steady participation.',
    architectureSummary:
      'Daily Wellness Tasks → Activity Tracking → Gamified Rewards → Unified User Progress.',
    stack: ['Product Design', 'Activity Tracking', 'Gamification', 'User-Centric UX'],
    githubUrl: 'https://github.com/chadivesaisasidharreddy098',
    deliverables: [
      'Unified physical & mental well-being application concept',
      'Daily activity tracking & gamified reward loop design',
    ],
    futureImprovements: [
      'Expand into a live web/mobile app with personalized habit recommendations.',
    ],
  },
];

export const techCategories: TechCategory[] = [
  { id: 'programming', index: '01', label: 'Programming', summary: 'Languages for backend services, AI pipelines, web UIs, and data queries.' },
  { id: 'ai', index: '02', label: 'AI & ML', summary: 'Certified foundations in Generative AI, ML, enterprise AI, and local LLMs.' },
  { id: 'agentic', index: '03', label: 'Agentic AI', summary: 'Multi-step stateful graphs and collaborative agent frameworks.' },
  { id: 'integration', index: '04', label: 'Integration', summary: 'MuleSoft API-led connectivity, RAML 1.0, and API management.' },
  { id: 'backend', index: '05', label: 'Backend & Auth', summary: 'RESTful APIs and production authentication/security primitives.' },
  { id: 'database', index: '06', label: 'Database', summary: 'Relational persistence for transactions, apps, and telemetry.' },
  { id: 'security', index: '07', label: 'Security & CTI', summary: 'Threat monitoring and indicator reputation enrichment tools.' },
  { id: 'cloud', index: '08', label: 'Cloud', summary: 'Cloud platforms powering modern AI, API, and web deployments.' },
  { id: 'devops', index: '09', label: 'Development', summary: 'Version control and containerization workflows.' },
  { id: 'soft', index: '10', label: 'Strengths', summary: 'Teamwork and problem-solving skills from projects & internship.' },
];

export const techTools: TechTool[] = [
  { name: 'Python', category: 'programming', usage: 'Primary language (Infosys Springboard certified) for AI, FastAPI, and automation.', status: 'Verified' },
  { name: 'JavaScript', category: 'programming', usage: 'Modern web interfaces and interactive client-side apps.', status: 'Active' },
  { name: 'SQL', category: 'programming', usage: 'Relational queries, joins, and schema design.', status: 'Verified' },
  { name: 'Generative AI', category: 'ai', usage: 'MCA specialization at SRM University; certified by LinkedIn Learning & IBM.', status: 'Verified' },
  { name: 'Machine Learning', category: 'ai', usage: 'Fundamentals & applied problem statements via AICTE & Google internship.', status: 'Verified' },
  { name: 'Enterprise AI Deployment', category: 'ai', usage: 'IBM-certified foundations in Enterprise-Grade AI & Data Science.', status: 'Verified' },
  { name: 'Ollama', category: 'ai', usage: 'Running local open-weight LLMs for private experimentation in CTIaaS.', status: 'Active' },
  { name: 'LangChain', category: 'ai', usage: 'Prompt chains, tool calls, and RAG pipelines.', status: 'Active' },
  { name: 'Hugging Face', category: 'ai', usage: 'Working with open-weight models, tokenizers, and datasets.', status: 'Active' },
  { name: 'LangGraph', category: 'agentic', usage: 'Stateful multi-step agent routing and human review checkpoints.', status: 'Active' },
  { name: 'CrewAI', category: 'agentic', usage: 'Role-specialized multi-agent collaboration workflows.', status: 'Active' },
  { name: 'MuleSoft', category: 'integration', usage: 'API-led integration workflows powering FintechAPI.', status: 'Verified' },
  { name: 'RAML 1.0', category: 'integration', usage: 'Contract-first API specification in FintechAPI.', status: 'Verified' },
  { name: 'API Management', category: 'integration', usage: 'Securing, versioning, and exposing reusable APIs.', status: 'Verified' },
  { name: 'FastAPI', category: 'backend', usage: 'Python REST backend serving AI models and CTIaaS endpoints.', status: 'Active' },
  { name: 'REST APIs', category: 'backend', usage: 'Designing and consuming reliable HTTP service contracts.', status: 'Verified' },
  { name: 'JWT', category: 'backend', usage: 'Token-based authentication in FintechAPI.', status: 'Verified' },
  { name: 'RBAC', category: 'backend', usage: 'Role-based access control protecting payment & transaction routes.', status: 'Verified' },
  { name: 'BCrypt', category: 'backend', usage: 'Salted password hashing in FintechAPI.', status: 'Verified' },
  { name: 'MySQL', category: 'database', usage: 'Relational storage in FintechAPI and planned storage in CTIaaS.', status: 'Verified' },
  { name: 'Wazuh', category: 'security', usage: 'Security monitoring & alert telemetry exploration.', status: 'Exploring' },
  { name: 'VirusTotal', category: 'security', usage: 'File, hash, domain, and URL reputation enrichment API.', status: 'Active' },
  { name: 'AbuseIPDB', category: 'security', usage: 'IP abuse confidence lookup and indicator context.', status: 'Active' },
  { name: 'AWS', category: 'cloud', usage: 'AWS Cloud Computing core services & deployment foundations.', status: 'Verified' },
  { name: 'Azure', category: 'cloud', usage: 'Exploring Agentic AI & cloud tooling (NNIT Azure session attendee).', status: 'Exploring' },
  { name: 'Git', category: 'devops', usage: 'Version control and collaboration on GitHub.', status: 'Verified' },
  { name: 'Docker', category: 'devops', usage: 'Containerizing APIs and services for consistent execution.', status: 'Active' },
  { name: 'Effective Communication', category: 'soft', usage: 'Clear collaboration across engineering teams and presentations.', status: 'Verified' },
  { name: 'Active Listening', category: 'soft', usage: 'Thoughtful requirements gathering and teamwork.', status: 'Verified' },
  { name: 'Analytical Thinking', category: 'soft', usage: 'Structured debugging and system architecture design.', status: 'Verified' },
];

export const careerTimeline: TimelineEntry[] = [
  {
    id: 'tl-bca',
    period: '2022 — 2025',
    phase: 'Undergraduate',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Mohan Babu University · AR/VR · CGPA 8.38',
    description: 'Built core software engineering foundations with a specialization in Augmented Reality & Virtual Reality.',
    status: 'Completed',
  },
  {
    id: 'tl-holistic',
    period: '2024',
    phase: 'Project',
    title: 'Holistic Fit Platform Concept',
    institution: 'Mohan Babu University',
    description: 'Designed a unified physical fitness and mental well-being app featuring daily tracking and gamified rewards.',
    status: 'Completed',
  },
  {
    id: 'tl-intern',
    period: '10 Weeks',
    phase: 'Internship',
    title: 'AI-ML Virtual Internship',
    institution: 'AICTE & Google for Developers (Ministry of Education)',
    description: 'Applied machine learning fundamentals to real-world problem statements through peer project workflows.',
    status: 'Completed',
  },
  {
    id: 'tl-mca',
    period: '2025 — May 2027',
    phase: 'Postgraduate',
    title: 'Master of Computer Applications (MCA)',
    institution: 'SRM University, Chennai · Generative AI · 1st Year CGPA 8.80',
    description: 'Deepening skills across Generative AI, cloud computing, MuleSoft integration, and backend engineering.',
    status: 'Current',
  },
  {
    id: 'tl-builds',
    period: 'In Progress',
    phase: 'Active Builds',
    title: 'CTIaaS & FintechAPI',
    institution: 'Personal & MCA Projects',
    description: 'Developing multi-agent threat intelligence (CTIaaS) and secure MuleSoft payment APIs (FintechAPI).',
    status: 'Current',
  },
  {
    id: 'tl-next',
    period: 'Next Step',
    phase: 'Career Goal',
    title: 'AI, Cloud & API Engineering Roles',
    institution: 'Open to Internships & Full-Time Opportunities',
    description: 'Ready to contribute to teams building practical AI systems, secure APIs, and scalable cloud products.',
    status: 'Future',
  },
];

export const defaultBuildingItems: BuildingItem[] = [
  {
    id: 'b-ctiaas',
    code: '01',
    title: 'CTIaaS — Agentic AI Threat Intelligence',
    stream: 'Flagship MCA Project',
    status: 'Active',
    summary: 'Building the multi-agent state graph, IOC extraction flow, and VirusTotal / AbuseIPDB enrichment pipeline.',
    updatedLabel: 'Expected March 2027',
    link: '/ctiaas',
  },
  {
    id: 'b-fintech',
    code: '02',
    title: 'FintechAPI — Payment & Transaction API',
    stream: 'MuleSoft & Backend',
    status: 'Active',
    summary: 'Developing secure payment workflows with RAML 1.0, MySQL, JWT auth, RBAC, and BCrypt security.',
    updatedLabel: 'In Progress',
    link: '/projects/fintech-api',
  },
  {
    id: 'b-agentic',
    code: '03',
    title: 'Agentic AI Prototypes (LangGraph & CrewAI)',
    stream: 'Hands-On Labs',
    status: 'Experimenting',
    summary: 'Testing tool-calling reliability and local model inference using Ollama and Hugging Face.',
    updatedLabel: 'Iterative',
    link: '/#focus',
  },
  {
    id: 'b-cloud',
    code: '04',
    title: 'AWS, Docker & Enterprise Deployment',
    stream: 'Skill Growth',
    status: 'Designing',
    summary: 'Containerizing APIs and applying AWS & Azure foundations to prepare projects for live deployment.',
    updatedLabel: 'Continuous',
    link: '/#skills',
  },
];

export const credentialsList: CredentialItem[] = [
  {
    id: 'cert-ibm-ds',
    index: '01',
    type: 'Certification',
    title: 'Getting Started with Enterprise Data Science',
    issuer: 'IBM',
    date: 'Verified',
    detail: 'Enterprise data science methodologies, workflows, and analytical foundations.',
  },
  {
    id: 'cert-ibm-ai',
    index: '02',
    type: 'Certification',
    title: 'Getting Started with Enterprise-Grade AI',
    issuer: 'IBM',
    date: 'Verified',
    detail: 'Enterprise AI deployment, lifecycle practices, and reliability concepts.',
  },
  {
    id: 'cert-google-dm',
    index: '03',
    type: 'Certification',
    title: 'Google Digital Marketing & E-Commerce',
    issuer: 'Coursera / Google',
    date: 'Verified',
    detail: 'Digital strategy, analytics, and e-commerce fundamentals.',
  },
  {
    id: 'cert-infosys-py',
    index: '04',
    type: 'Certification',
    title: 'Basics of Python',
    issuer: 'Infosys Springboard',
    date: 'Verified',
    detail: 'Core Python programming supporting AI, backend, and automation builds.',
  },
  {
    id: 'cert-li-genai',
    index: '05',
    type: 'Certification',
    title: 'What Is Generative AI',
    issuer: 'LinkedIn Learning',
    date: 'Verified',
    detail: 'Foundational grounding in Generative AI systems and real-world applications.',
  },
  {
    id: 'ws-nnit',
    index: '06',
    type: 'Workshop',
    title: '“From Generative to Agentic AI: Exploring the Next Era with Microsoft Azure”',
    issuer: 'Senior Solutions Architect (Azure), NNIT',
    date: 'Attended',
    detail: 'Technical session on building autonomous agentic AI workflows on Microsoft Azure.',
  },
  {
    id: 'ws-svu',
    index: '07',
    type: 'Seminar',
    title: 'Industry Integrated Data Science Seminar (Virtual)',
    issuer: 'Sri Venkateswara University & ExaFluence Inc.',
    date: 'Attended',
    detail: 'Industry-aligned seminar bridging data science concepts with real project workflows.',
  },
  {
    id: 'ws-gateway',
    index: '08',
    type: 'Webinar',
    title: 'Webinar on Agile with DevOps',
    issuer: 'Gateway Software Solutions',
    date: 'Attended',
    detail: 'Agile delivery and DevOps practices for modern software teams.',
  },
];
