import type { CSSProperties } from "react";

/** Display labels for the lowercase tag slugs stored in content.ts. */
const TAG_LABELS: Record<string, string> = {
  python: "Python",
  fastapi: "FastAPI",
  sqlite: "SQLite",
  rag: "RAG",
  evals: "Evals",
  "tool-calling": "Tool calling",
  guardrails: "Guardrails",
  playwright: "Playwright",
  "google-maps": "Google Maps",
  "lead-generation": "Lead generation",
  "web-scraping": "Web scraping",
  "google-places-api": "Google Places API",
};

export function formatTag(tag: string): string {
  return TAG_LABELS[tag] ?? tag;
}

export function formatTags(tags: string[]): string[] {
  return tags.map(formatTag);
}

/** Minimal inline style helper for CSS custom properties in JSX. */
export function cssVars(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties;
}

/** Two-digit ledger numbers: 01, 02, … */
export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
