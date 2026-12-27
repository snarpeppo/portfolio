// ─── Profile ───
export interface ExperienceProject {
  title?: string;
  meta?: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  /** Role context shown under the title: client, program, location. */
  context?: string;
  period: string;
  projects: ExperienceProject[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  /** Short explainer when the qualification name needs one (e.g. ITS). */
  note?: string;
}

export interface OpenTo {
  status: string;
  roles: string;
  work: string;
  eligibility: string;
  notice: string;
  languages: string;
  currently: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  coordinates: string;
  yearsOfExperience: string;
  tagline: string;
  bioIntro: string[];
  bio: string[];
  email: string;
  social: {
    github: string;
    linkedin: string;
  };
  openTo: OpenTo;
  skills: Record<string, string[]>;
  experience: Experience[];
  education: Education[];
}

export const profile: Profile = {
  name: "Gabriele Battistata",
  role: "Applied AI Engineer",
  location: "Berlin, Germany",
  coordinates: "52.5200° N, 13.4050° E",
  yearsOfExperience: "5+ years in software",
  tagline:
    "I build enterprise and industrial software that digitizes complex processes — and applied AI systems with the same rigor: RAG, evals, tool calling, guardrails.",
  bioIntro: [
    "I'm an applied AI engineer based in Berlin. For 5+ years I've built enterprise and industrial software for Stellantis/FIAT — an offline PWA used by 2,500+ dealerships across EMEA and LATAM, and a COBOL → Node.js migration that handles 1,000+ material records a day.",
    "I relocated to Berlin in 2026. I now build applied AI systems with the same approach — build it, measure it, ship it. Latest public work: an open-source RAG copilot in Python, gated by a 45-question evaluation set.",
  ],
  bio: [
    "Outside of work, I spend my time on 3D modeling and printing, photography (both digital and analog), and riding my motorcycle whenever I can. I'm naturally curious about how things work and enjoy building them, whether it's software or more hands-on projects.",
    "In my free time, I like coding small tools and personal projects — especially when the idea sparks my curiosity or the process of building it is enjoyable. Sometimes they're useful, other times they exist simply because I felt like making them.",
  ],
  email: "gabrielebattistata@gmail.com",
  social: {
    github: "https://github.com/snarpeppo",
    linkedin: "https://www.linkedin.com/in/gabriele-battistata/",
  },
  openTo: {
    status: "Open to new opportunities",
    roles:
      "Applied AI Engineer · AI Product Engineer · Forward-Deployed Engineer · Senior Full-Stack Engineer",
    work: "Remote (EU) or hybrid Berlin",
    eligibility: "EU citizen",
    notice: "2 weeks",
    languages: "English (fluent) · Italian (native)",
    currently:
      "Full Stack Developer at Present S.p.A. — consultant for the Stellantis/FIAT group",
  },
  skills: {
    "AI & LLM": [
      "Python",
      "FastAPI",
      "Pydantic",
      "httpx",
      "pytest",
      "LLM APIs (OpenAI-compatible)",
      "Tool calling",
      "RAG & embeddings",
      "Evals (deterministic + LLM-as-judge)",
      "Prompt-injection guardrails",
      "MCP servers",
      "Tracing (token/cost/latency)",
      "Agentic coding (OpenCode)",
    ],
    Frontend: [
      "Angular",
      "React",
      "Next.js",
      "Vue 3",
      "TypeScript",
      "JavaScript",
      "jQuery",
      "Handlebars",
      "Tailwind CSS",
      "HTML/CSS",
    ],
    Backend: ["C#", ".NET", "Node.js", "Express", "NestJS"],
    "Data & tooling": [
      "SQL / SQLite",
      "Playwright",
      "Git",
      "GitHub Actions (CI/CD)",
      "Docker",
      "Linux",
      "Azure",
      "CUPS",
      "MicroPython (M5Stack)",
    ],
  },
  experience: [
    {
      role: "Full Stack Developer",
      company: "Present S.p.A.",
      context: "Consultant for the Stellantis/FIAT group · Turin, Italy",
      period: "Sep 2021 — Present",
      projects: [
        {
          title: "Stellantis Dealership PWA",
          meta: "Angular · .NET",
          items: [
            "Shipped the offline-capable Angular + .NET PWA used by authorized Stellantis/FIAT dealership workshops (2,500+ dealerships, EMEA + LATAM): offline vehicle quality checks, anomaly marking, QC review and edit.",
          ],
        },
        {
          title: "Vehicle Diagnostics Dashboards",
          meta: "Angular · .NET",
          items: [
            "Built Angular + .NET dashboards that search and analyze logs from the Stellantis vehicle-diagnostics APIs.",
            "Wrote the end-to-end test suite (Playwright + Node.js) for the PWA and the analytics site — 78 test cases across 12 spec files.",
          ],
        },
        {
          title: "FIAT Inventory Scheduler",
          meta: "COBOL → Node.js",
          items: [
            "Migrated a legacy COBOL flat-file scheduler to Node.js: processes 1,000+ CSV material records per day and updates FIAT plant inventory across Europe.",
          ],
        },
      ],
    },
    {
      role: "Working Student — Junior Full Stack Developer",
      company: "Present S.p.A.",
      context: "Turin, Italy",
      period: "Sep 2020 — Sep 2021",
      projects: [
        {
          items: [
            "Built a jQuery + Handlebars PWA over CUPS printing APIs: printer settings, live queue view and job deletion.",
            "Learned Vue 3 independently and built a print-queue manager for the office's 3D printer.",
          ],
        },
      ],
    },
  ],
  education: [
    {
      degree: "Higher Technician in Backend System Integration",
      school: "ITS ICT Foundation",
      period: "2019 — 2021",
      note: "ITS stands for Istituto Tecnico Superiore — Italy's two-year post-secondary technical academy.",
    },
    {
      degree: "IT Diploma",
      school: "I.I.S. Giuseppe Peano",
      period: "2013 — 2019",
    },
  ],
};

// ─── Profile gallery images (contextual alt text + specimen captions) ───
export interface ProfileImage {
  src: string;
  alt: string;
  caption: string;
}

export const profileImages: ProfileImage[] = [
  { src: "/images/profile-1.jpg", alt: "Portrait of Gabriele Battistata", caption: "Fig. 01 — Portrait, Berlin" },
];

// ─── Projects ───
export interface ProjectMediaFallback {
  tag: string;
  command: string;
  rows: { key: string; value: string }[];
  foot?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  details: string[];
  tags: string[];
  /** Short index label shown in ledger rows: AI · Tool */
  kind: string;
  /** Primary stack summary for the index table. */
  stack: string[];
  role?: string;
  timeline?: string;
  result?: string;
  image?: string;
  /** Typographic "data plate" rendered when the build has no figure. */
  mediaFallback?: ProjectMediaFallback;
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  year: string;
}

export const projects: Project[] = [
  {
    slug: "legacy-rag-copilot",
    title: "Legacy-Data RAG Copilot",
    kind: "AI",
    stack: ["Python", "FastAPI", "SQLite"],
    description:
      "Eval-gated RAG copilot over synthetic COBOL-origin materials data — 2,000 fixed-width records → 1,900 distinct materials, 1,872 loaded (98.5%), 150 SOP chunks, three read-only tools and an explicit abstention rule.",
    details: [
      "2,000 fixed-width records → 1,900 distinct materials, 1,872 loaded (98.5%) — 150 SOP chunks indexed for retrieval",
      "Three read-only tools (SQL lookup, aggregate, embedding search) behind a native tool-calling loop, citations validated against tool outputs, explicit abstention",
      "45-question evaluation set (30 public, 15 held out): 30/30 and 15/15 correct; 0 critical failures incl. 6 prompt-injection probes",
      "7 rule-based checks + LLM judge; 9 CI quality gates; 288 automated tests (pytest); p95 latency 6.5 s (dev) / 35.9 s (held-out); token/cost tracing per answer; MIT, v0.1",
    ],
    tags: [
      "python",
      "fastapi",
      "sqlite",
      "rag",
      "evals",
      "tool-calling",
      "guardrails",
    ],
    role: "Solo build — product, backend, evaluation, CI (orchestrated through an OpenCode agent workflow)",
    timeline: "2026 · 6 milestones (M0–M6) → v0.1",
    result: "30/30 dev and 15/15 held-out answers correct · 0 critical failures · 9/9 CI gates green",
    mediaFallback: {
      tag: "RAG · EVALS",
      command: "./eval --offline",
      rows: [
        { key: "dev", value: "30/30" },
        { key: "held-out", value: "15/15" },
      ],
      foot: "288 tests · 9 CI gates",
    },
    links: {
      github: "https://github.com/snarpeppo/legacy-rag-copilot",
    },
    year: "2026",
  },
  {
    slug: "client-scraper",
    title: "clientScraper",
    kind: "Tool",
    stack: ["Python", "Playwright"],
    image: "/images/projectsImg/ClientScraper.webp",
    description:
      "Automated lead generation tool that identifies local businesses without a proper website and prioritizes them for outbound sales activities.",
    details: [
      "Automated Google Maps search by city and configurable categories, extracting leads and verifying their online presence",
      "Two-phase enrichment: visible data collection with Playwright and phone/website integration via Google Places API",
      "Lead Priority Score that segments leads into tiers (Ghost, Facebook Only, Feature Gap, Solid Site)",
      "CSV export and self-contained HTML dashboard with filtering, sorting, quick actions, and contact tracking with local persistence",
    ],
    tags: [
      "playwright",
      "python",
      "google-maps",
      "lead-generation",
      "web-scraping",
      "google-places-api",
    ],
    role: "Solo build — scraping, scoring, dashboard",
    timeline: "2026",
    result: "Used by friends and colleagues for outbound lead lists",
    links: {
      github: "https://github.com/snarpeppo/clientScraper",
    },
    year: "2026",
  },
];

// ─── 3D Models ───
export interface Model3D {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  dimensions?: string;
  printTime?: string;
  filament?: string;
  tools?: string;
  fileSize?: string;
  image?: string;
  stlUrl?: string;
  date: string;
}

export const models3d: Model3D[] = [
  {
    id: "coffe-dispenser",
    title: "Coffee Capsule Dispenser",
    description:
      "A dispenser for individually wrapped flat coffee pods — by a coffee consumer, for a coffee consumer.",
    category: "Office",
    tags: ["Fusion 360", "PLA"],
    tools: "Fusion 360",
    filament: "PLA",
    fileSize: "230 KB",
    date: "2025-05-01",
    stlUrl: "/3D/Dispenser-Caffe.stl",
  },
  {
    id: "burago-skadis-display",
    title: "1/18 Burago Model Display",
    description:
      "Skadis (Pegboard) mount for displaying 1/18 scale Burago model cars.",
    category: "Model Making",
    tags: ["Fusion 360", "PLA"],
    tools: "Fusion 360",
    filament: "PLA",
    fileSize: "193 KB",
    date: "2025-05-01",
    stlUrl: "/3D/burago-skadis-display.stl",
  },
];
