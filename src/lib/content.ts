// ─── Profile ───
export const profile = {
  name: "Gabriele Battistata",
  role: "Full Stack Developer",
  location: "Berlin, Germany",
  coordinates: "52.5200° N, 13.4050° E",
  yearsOfExperience: "5+ years",
  tagline:
    "I build web applications and enterprise platforms that digitize complex processes, integrate critical data, and support large-scale operations.",
  taglineHook:
    "— but that's not all: I also 3D-print, shoot film, and ride my motorcycle whenever I can.",
  bio: [
    "Outside of work, I spend my time on 3D modeling and printing, photography (both digital and analog), and riding my motorcycle whenever I can. I'm naturally curious about how things work and enjoy building them, whether it's software or more hands-on projects.",
    "In my free time, I like coding small tools and personal projects — especially when the idea sparks my curiosity or the process of building it is enjoyable. Sometimes they're useful, other times they exist simply because I felt like making them."
  ],
  email: "gabrielebattistata@gmail.com",
  social: {
    github: "https://github.com/snarpeppo",
    linkedin: "https://www.linkedin.com/in/gabriele-battistata/",
  },
  skills: {
    Frontend: [
      "Angular",
      "React",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "jQuery",
      "Tailwind CSS",
    ],
    Backend: [".NET Core 7+", "Node.js", "Express", "C#", "Nest.js", "Go"],
    "Testing & QA": [
      "Playwright",
      "E2E Testing",
    ],
    "DevOps & Tools": [
      "Docker",
      "Git",
      "CI/CD",
      "Linux",
      "CUPS",
    ],
    Creative: [
      "FreeCAD",
      "Fusion 360",
      "Davinci Resolve",
    ],
  },
  experience: [
    {
      role: "Full Stack Developer",
      company: "Present S.p.a",
      period: "2021 — Present",
      projects: [
        {
          title: "Stellantis Dealership PWA",
          meta: "Angular · .NET Core 7",
          items: [
            "Developed a mission-critical PWA (Angular + .NET Core 7) for authorized Stellantis group dealerships worldwide",
            "Vehicle intervention tracking with offline quality check creation and anomaly management",
            "Real-time dashboards for vehicle diagnostic API log analysis",
          ],
        },
        {
          title: "FIAT Inventory Scheduler",
          meta: "COBOL → Node.js",
          items: [
            "Built analytical dashboards for vehicle diagnostic API log analysis",
            "Migrated a flat-file scheduler from COBOL to Node.js for FIAT plant inventory management across Europe",
          ],
        },
      ],
    },
    {
      role: "Working Student — Junior Full Stack Developer",
      company: "Present S.p.a",
      period: "2020 — 2021",
      projects: [
        {
          items: [
            "Developed a PWA with jQuery and Handlebars leveraging CUPS APIs for print settings customization and queue management",
            "Self-taught Vue.js 3 to build a 3D print queue management solution for the office",
          ],
        },
      ],
    },
  ],
  education: [
    {
      degree: "Higher Technician in Backend Systems Integration",
      school: "ITS ICT Foundation for Information and Communication Technologies",
      period: "2019 — 2021",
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
  { src: "/images/profile-2.jpg", alt: "Gabriele Battistata working at his desk", caption: "Fig. 02 — At the desk" },
  { src: "/images/profile-3.jpg", alt: "Gabriele Battistata at the 3D printing workbench", caption: "Fig. 03 — At the 3D bench" },
];

// ─── Projects ───
export interface Project {
  slug: string;
  title: string;
  description: string;
  details: string[];
  tags: string[];
  /** Short index label shown in ledger rows: Web · Tool · IoT */
  kind: string;
  /** Primary stack summary for the index table. */
  stack: string[];
  image?: string;
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  year: string;
}

export const projects: Project[] = [
  {
    slug: "olio-emanuela",
    title: "Olio Emanuela",
    kind: "Web",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/images/projectsImg/OlioEmanuela.webp",
    description:
      "Concept landing page for a boutique Puglian extra-virgin olive-oil estate — a slow, print-inspired single page built without frameworks or build steps.",
    details: [
      "Single-page Italian showcase covering the estate's story, three numbered oils, six-hour milling method, hand-drawn estate map and visit requests",
      "Print-inspired design system with olive/ivory duotone photography, custom SVG line art and self-hosted Cormorant Garamond + Jost typography",
      "Vanilla JavaScript interactions: accessible product dialogs, focus-trapped mobile menu, scroll spy, reveal animations and a validated mailto contact form",
      "Dependency-free static site deployed on AlterVista; WCAG AA contrast, 0 axe-core violations and layouts tested from 320 to 1440 px",
    ],
    tags: [
      "html",
      "css",
      "javascript",
      "svg",
      "accessibility",
      "responsive",
    ],
    links: {
      live: "https://mediapedia.altervista.org/",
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
      "Proprietary Lead Priority Score that segments leads into tiers (Ghost, Facebook Only, Feature Gap, Solid Site)",
      "CSV export and self-contained HTML dashboard with filtering, sorting, quick actions, and contact tracking with local persistence",
    ],
    tags: [
      "playwright",
      "python",
      "google-maps",
      "lead-generation",
      "web-scraping",
      "google-places-api",
      "sales-tool",
    ],
    links: {
      github: "https://github.com/snarpeppo/clientScraper",
    },
    year: "2026",
  },
  {
    slug: "esp32-weather-station",
    title: "Weather Display for M5Stack",
    kind: "IoT",
    stack: ["MicroPython", "M5Stack"],
    image: "/images/projectsImg/WeatherM5Atom.webp",
    description: "M5Stack project that connects to Wi-Fi, fetches weather data from a remote endpoint, and displays different LED animations based on atmospheric conditions.",
    details: [
      "Automatic Wi-Fi connection with fallback to a secondary network in case of failure",
      "Periodic HTTP endpoint polling to retrieve the current weather code",
      "Custom LED animations for each condition: sunny, cloudy, light rain, and heavy rain",
      "Automatic reboot logic on connection errors to ensure display reliability",
      "Manually crafted animations using RGB frame sequences on the built-in LED matrix",
    ],
    tags: [
      "m5stack",
      "micropython",
      "iot",
      "weather",
      "led-matrix",
      "wifi",
      "embedded",
    ],
    links: {
      github: "https://github.com/snarpeppo/WeatherStick",
    },
    year: "2023"
  }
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

