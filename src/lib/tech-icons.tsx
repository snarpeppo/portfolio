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
  SiBlender,
  SiFigma,
  SiGo,
  SiFreecad,
  SiDavinciresolve,
} from "react-icons/si";
import { DiDatabase, DiTerminal } from "react-icons/di";
import {
  MdOutlineScience,
  MdOutlineBuild,
  MdPalette,
} from "react-icons/md";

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
  // Frontend
  Angular: <SiAngular />,
  React: <SiReact />,
  "Next.js": <SiNextdotjs />,
  "Vue.js": <SiVuedotjs />,
  TypeScript: <SiTypescript />,
  JavaScript: <SiJavascript />,
  jQuery: <SiJquery />,
  "Tailwind CSS": <SiTailwindcss />,
  PWA: <MdOutlineScience />,

  // Backend
  ".NET Core 7+": <SiDotnet />,
  "Node.js": <SiNodedotjs />,
  Express: <SiExpress />,
  "C#": <CSharpIcon />,
  "Nest.js": <SiNestjs />,
  Go: <SiGo />,
  REST: <DiDatabase />,
  COBOL: <DiTerminal />,

  // Testing & QA
  Playwright: <PlaywrightIcon />,
  "E2E Testing": <MdOutlineBuild />,

  // DevOps & Tools
  Docker: <SiDocker />,
  Git: <SiGit />,
  "CI/CD": <DiTerminal />,
  Linux: <SiLinux />,
  CUPS: <DiTerminal />,

  // Creative
  Blender: <SiBlender />,
  "Fusion 360": <MdPalette />,
  "3D Printing": <MdOutlineScience />,
  Figma: <SiFigma />,
  FreeCAD: <SiFreecad />,
  "Davinci Resolve": <SiDavinciresolve />,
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
