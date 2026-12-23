import { ReactNode } from "react";
import {
  SiAngular,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiTypescript,
  SiJavascript,
  SiJquery,
  SiTailwindcss,
  SiNestjs,
  SiDotnet,
  SiNodedotjs,
  SiExpress,
  SiDocker,
  SiGit,
  SiLinux,
  SiPython,
  SiFastapi,
  SiPydantic,
  SiPytest,
  SiSqlite,
  SiGithubactions,
  SiMicropython,
  SiHandlebarsdotjs,
} from "react-icons/si";
import { DiTerminal } from "react-icons/di";
import { MdPalette } from "react-icons/md";

/* ─── Custom SVG Icons for technologies not in react-icons ─── */

function CSharpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="1em" height="1em">
      <text x="3" y="18" fontSize="16" fontWeight="700" stroke="none" fill="currentColor">C#</text>
    </svg>
  );
}

function PlaywrightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="1em" height="1em">
      <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ─── Icon Map ─── */

const iconMap: Record<string, ReactNode> = {
  // AI & LLM
  Python: <SiPython />,
  FastAPI: <SiFastapi />,
  Pydantic: <SiPydantic />,
  pytest: <SiPytest />,

  // Frontend
  Angular: <SiAngular />,
  React: <SiReact />,
  "Next.js": <SiNextdotjs />,
  "Vue 3": <SiVuedotjs />,
  TypeScript: <SiTypescript />,
  JavaScript: <SiJavascript />,
  jQuery: <SiJquery />,
  Handlebars: <SiHandlebarsdotjs />,
  "Tailwind CSS": <SiTailwindcss />,

  // Backend
  ".NET": <SiDotnet />,
  "Node.js": <SiNodedotjs />,
  Express: <SiExpress />,
  "C#": <CSharpIcon />,
  NestJS: <SiNestjs />,

  // Data & tooling
  "SQL / SQLite": <SiSqlite />,
  Playwright: <PlaywrightIcon />,
  Git: <SiGit />,
  "GitHub Actions (CI/CD)": <SiGithubactions />,
  Docker: <SiDocker />,
  Linux: <SiLinux />,
  CUPS: <DiTerminal />,
  "MicroPython (M5Stack)": <SiMicropython />,

  // Creative
  "Fusion 360": <MdPalette />,
};

const normalizedIconMap = new Map(
  Object.entries(iconMap).map(([name, icon]) => [
    name.toLowerCase().replace(/[^a-z0-9]/g, ""),
    icon,
  ])
);

export function getTechIcon(name: string): ReactNode | undefined {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  return iconMap[name] ?? normalizedIconMap.get(normalized);
}
