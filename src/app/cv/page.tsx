import type { Metadata } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Band } from "@/components/ui/Band";
import { BrandText } from "@/components/ui/BrandText";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { IndexRail, type IndexRailItem } from "@/components/ui/IndexRail";
import { PrintButton } from "@/components/ui/PrintButton";
import { cssVars, pad2 } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { LAST_UPDATED } from "@/lib/site";
import { profile } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "CV",
  description:
    "CV of Gabriele Battistata — software engineer in Berlin, 5+ years in enterprise software, moving into applied AI. One page, PDF.",
  path: "/cv",
});

const CV_PDF_HREF = "/cv/Gabriele_Battistata_CV.pdf";
const CV_PDF_NAME = "Gabriele_Battistata_CV.pdf";
const CV_SITE_URL = "https://gabriele-battistata.vercel.app/";
// Mirrors the PDF (UK spelling) — the rest of the site uses US spelling.
const CV_ROLE =
  "Applied AI Engineer — enterprise & industrial data · RAG · evals · tool calling · guardrails";
const CV_SUB =
  "Enterprise engineer with 5+ years in software (Stellantis/FIAT) moving into applied AI.";
const CV_TERMS = `${profile.openTo.eligibility} · ${profile.openTo.work} · ${profile.openTo.notice}' notice`;
const CV_WORKFLOW =
  "Built Legacy-Data RAG Copilot end-to-end with an OpenCode agent harness: role-specific sub-agents (product, UX, frontend, backend, QA, architecture), custom skills, MCP servers, spec-first plans, automated gates (lint, typecheck, build, tests).";

const cvRail: IndexRailItem[] = [
  { id: "impact", index: "01", label: "Selected impact" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "projects", index: "03", label: "Selected projects" },
  { id: "workflow", index: "04", label: "AI workflow" },
  { id: "skills", index: "05", label: "Skills" },
  { id: "education", index: "06", label: "Education & languages" },
];

const cvImpact: { tag: string; body: ReactNode }[] = [
  {
    tag: "Capstone",
    body: (
      <>
        Built <strong>Legacy-Data RAG Copilot</strong> (public, MIT): RAG
        copilot in Python — 45-question evaluation set (30 public, 15 held
        out), <strong>30/30 and 15/15 answers correct</strong>; 9 CI quality
        gates; 288 automated tests.
      </>
    ),
  },
  {
    tag: "Enterprise",
    body: (
      <>
        Offline-capable Angular + .NET PWA for authorised Stellantis/FIAT
        dealership workshops — <strong>2,500+ dealerships</strong> across EMEA
        and LATAM.
      </>
    ),
  },
  {
    tag: "Migration",
    body: (
      <>
        COBOL → Node.js migration:{" "}
        <strong>1,000+ material records per day</strong> for FIAT plants across
        Europe.
      </>
    ),
  },
];

const cvExperience = [
  {
    role: "Full Stack Developer",
    company: "Present S.p.A.",
    note: "Consultant for the Stellantis/FIAT group · Turin, Italy",
    period: "Sep 2021 — Present",
    bullets: [
      "Shipped the offline-capable Angular + .NET PWA used by authorised Stellantis/FIAT dealership workshops (2,500+ dealerships, EMEA + LATAM): offline vehicle quality checks, anomaly marking, QC review and edit.",
      "Migrated a legacy COBOL flat-file scheduler to Node.js: processes 1,000+ CSV material records per day and updates FIAT plant inventory across Europe.",
      "Built Angular + .NET dashboards that search and analyse logs from the Stellantis vehicle-diagnostics APIs.",
      "Wrote the end-to-end test suite (Playwright + Node.js) for the PWA and the analytics site — 78 test cases across 12 spec files.",
    ],
  },
  {
    role: "Working Student — Junior Full Stack Developer",
    company: "Present S.p.A.",
    note: "Turin, Italy",
    period: "Sep 2020 — Sep 2021",
    bullets: [
      "Built a jQuery + Handlebars PWA over CUPS printing APIs: printer settings, live queue view and job deletion.",
      "Learned Vue 3 independently and built a print-queue manager for the office's 3D printer.",
    ],
  },
];

const cvProjects = [
  {
    title: "Legacy-Data RAG Copilot",
    year: "2026",
    repoHref: "https://github.com/snarpeppo/legacy-rag-copilot",
    repoLabel: "github.com/snarpeppo/legacy-rag-copilot",
    stack: "Python 3.12 · FastAPI · SQLite · httpx · pytest · GitHub Actions",
    bullets: [
      "Eval-gated RAG copilot over synthetic COBOL-origin materials data: 2,000 fixed-width records → 1,900 distinct materials, 1,872 loaded (98.5%) — 150 SOP chunks; three read-only tools (SQL lookup, aggregate, embedding search) behind a native tool-calling loop, citations validated against tool outputs, explicit abstention.",
      "45-question evaluation set (30 public, 15 held out): 30/30 and 15/15 correct; 0 critical failures incl. 6 prompt-injection probes; 7 rule-based checks + LLM judge; 9 CI quality gates; 288 automated tests (pytest); p95 latency 6.5 s (dev) / 35.9 s (held-out); token/cost tracing per answer. MIT, v0.1.",
    ],
  },
  {
    title: "clientScraper",
    year: "2026",
    repoHref: "https://github.com/snarpeppo/clientScraper",
    repoLabel: "github.com/snarpeppo/clientScraper",
    stack: "Python · Playwright · Google Places API",
    bullets: [
      "Lead-generation tool that finds local businesses without a proper website on Google Maps, verifies their online presence via the Google Places API, scores them and exports leads to CSV + an HTML dashboard; used by friends and colleagues.",
    ],
  },
];

const cvSkills = [
  {
    name: "AI & LLM",
    text: "LLM APIs (OpenAI-compatible), tool calling, RAG & embeddings, evals (deterministic checks, LLM-as-judge), prompt-injection guardrails, MCP servers, tracing (token/cost/latency), agentic coding (OpenCode)",
  },
  {
    name: "Programming",
    text: "Python (FastAPI, Pydantic, httpx, pytest), TypeScript / JavaScript (Node.js, Express, NestJS), C# / .NET",
  },
  {
    name: "Frontend",
    text: "Angular, React, Next.js, Vue 3, jQuery + Handlebars, Tailwind CSS, HTML/CSS",
  },
  {
    name: "Data & tooling",
    text: "SQL / SQLite, Playwright, Git, GitHub Actions (CI/CD), Docker, Linux, Azure, CUPS, MicroPython (M5Stack)",
  },
];

const cvEducation = [
  {
    degree: "Higher Technician in Backend System Integration",
    school: "ITS ICT Foundation",
    period: "2019 — 2021",
  },
  {
    degree: "IT diploma",
    school: "I.I.S. Giuseppe Peano",
    period: "2013 — 2019",
  },
];

const cvOpenTo = [
  { key: "Roles", value: profile.openTo.roles },
  { key: "Work", value: profile.openTo.work },
  { key: "Eligibility", value: profile.openTo.eligibility },
  { key: "Notice", value: `${profile.openTo.notice}' notice` },
  { key: "Languages", value: profile.openTo.languages },
  { key: "Currently", value: profile.openTo.currently },
];

export default function CvPage() {
  return (
    <div className="cv-page">
      {/* ─── Meta band ─── */}
      <div className="meta-band">
        <div className="container meta-band-inner">
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 60 })}
          >
            <span className="meta-key">[CV]</span>{" "}
            <span className="meta-val">Applied AI Engineer</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 110 })}
          >
            <span className="meta-key">[Format]</span>{" "}
            <span className="meta-val">PDF · 1 page</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 160 })}
          >
            <span className="meta-key">[Updated]</span>{" "}
            <span className="meta-val">{LAST_UPDATED}</span>
          </p>
        </div>
      </div>

      {/* ─── Page head ─── */}
      <div className="container page-head">
        <div className="page-title-row">
          <h1
            className="page-title"
            id="page-title"
            data-load="rise"
            style={cssVars({ "--d": 120 })}
          >
            CV
          </h1>
          <p
            className="page-count"
            aria-hidden="true"
            data-load="rise"
            style={cssVars({ "--d": 200 })}
          >
            (PDF · 01)
          </p>
        </div>
        <p
          className="page-sub body-lg"
          data-load="rise"
          style={cssVars({ "--d": 240 })}
        >
          {CV_SUB}
        </p>
        <div
          className="cv-actions"
          data-load="rise"
          style={cssVars({ "--d": 300 })}
        >
          <a
            className="pill pill--accent"
            href={CV_PDF_HREF}
            download={CV_PDF_NAME}
            type="application/pdf"
            aria-label="Download Gabriele Battistata's CV as PDF — 1 page"
          >
            Download PDF{" "}
            <span className="arrow arrow--down" aria-hidden="true">↓</span>
          </a>
          <PrintButton />
        </div>
      </div>

      {/* ─── Identity ─── */}
      <div className="cv-identity">
        <div className="container">
          <p className="cv-name">{profile.name}</p>
          <p className="cv-role">{CV_ROLE}</p>
          <ul className="cv-contact">
            <li>Berlin, Germany</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/snarpeppo{" "}
                <span className="arrow arrow--ne" aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/gabriele-battistata{" "}
                <span className="arrow arrow--ne" aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a
                href={CV_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                gabriele-battistata.vercel.app{" "}
                <span className="arrow arrow--ne" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
          <p className="cv-terms">
            <span className="meta-key">[Terms]</span> {CV_TERMS}
          </p>
        </div>
      </div>

      {/* ─── [01] Selected impact ─── */}
      <Band
        id="impact"
        index="01"
        title="Selected impact"
        spy
        meta="03 outcomes"
      >
        <div className="container">
          <ul className="rows cv-impact">
            {cvImpact.map((item, i) => (
              <li
                key={item.tag}
                className="rule-row cv-impact-row"
                data-reveal="row"
                data-reveal-group="impact"
              >
                <span className="row-index" aria-hidden="true">
                  IMP.{pad2(i + 1)}
                </span>
                <p className="row-key cv-row-key">[{item.tag}]</p>
                <p className="row-value cv-impact-value">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {/* ─── [02] Experience ─── */}
      <Band
        id="experience"
        index="02"
        title="Experience"
        spy
        meta="02 roles · 2020 — Present"
      >
        <div className="container">
          <div className="log cv-log">
            {cvExperience.map((exp, i) => (
              <Fragment key={`${exp.role}-${i}`}>
                <div
                  className="rule-row log-row log-role"
                  data-reveal="row"
                  data-reveal-group="experience"
                >
                  <span className="row-index" aria-hidden="true">
                    EXP.{pad2(i + 1)}
                  </span>
                  <p className="row-key log-period">[{exp.period}]</p>
                  <div className="row-value">
                    <h3 className="log-title">
                      {exp.role}{" "}
                      <span className="log-company">— {exp.company}</span>
                    </h3>
                    <p className="cv-role-note">{exp.note}</p>
                  </div>
                </div>
                <ul className="cv-bullets">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="rule-row log-row log-sub"
                      data-reveal="row"
                      data-reveal-group="experience"
                    >
                      <span className="row-index" aria-hidden="true" />
                      <span className="row-key log-dash" aria-hidden="true">
                        —
                      </span>
                      <p className="row-value log-bullet">{bullet}</p>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </div>
        </div>
      </Band>

      {/* ─── [03] Selected projects ─── */}
      <Band
        id="projects"
        index="03"
        title="Selected projects"
        spy
        meta="02 open source · 2026"
      >
        <div className="container">
          <div className="cv-projects">
            {cvProjects.map((project, i) => (
              <article key={project.title} className="cv-project">
                <div
                  className="rule-row cv-project-head"
                  data-reveal="row"
                  data-reveal-group="cv-projects"
                >
                  <span className="row-index" aria-hidden="true">
                    PRJ.{pad2(i + 1)}
                  </span>
                  <p className="row-key cv-row-key">[{project.year}]</p>
                  <div className="row-value">
                    <h3 className="cv-project-title">
                      <BrandText text={project.title} />
                    </h3>
                    <p className="cv-stack">{project.stack}</p>
                    <a
                      className="cv-repo"
                      href={project.repoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.repoLabel}{" "}
                      <span className="arrow arrow--ne" aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <ul className="cv-bullets">
                  {project.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="rule-row log-row log-sub"
                      data-reveal="row"
                      data-reveal-group="cv-projects"
                    >
                      <span className="row-index" aria-hidden="true" />
                      <span className="row-key log-dash" aria-hidden="true">
                        —
                      </span>
                      <p className="row-value log-bullet">{bullet}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Band>

      {/* ─── [04] AI workflow ─── */}
      <Band
        id="workflow"
        index="04"
        title="AI workflow"
        spy
        meta="OpenCode harness"
      >
        <div className="container">
          <div className="rows">
            <div
              className="rule-row cv-workflow-row"
              data-reveal="row"
              data-reveal-group="workflow"
            >
              <span className="row-index" aria-hidden="true">WF.01</span>
              <p className="row-key cv-row-key">[OpenCode harness]</p>
              <p className="row-value cv-prose">{CV_WORKFLOW}</p>
            </div>
          </div>
        </div>
      </Band>

      {/* ─── [05] Skills ─── */}
      <Band id="skills" index="05" title="Skills" spy meta="04 groups">
        <div className="container">
          <ul className="rows cv-skills">
            {cvSkills.map((group, i) => (
              <li
                key={group.name}
                className="rule-row stack-row"
                data-reveal="row"
                data-reveal-group="skills"
              >
                <span className="row-index" aria-hidden="true">
                  {pad2(i + 1)}
                </span>
                <p className="row-key stack-name">{group.name}</p>
                <p className="row-value cv-skill-value">{group.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {/* ─── [06] Education & languages ─── */}
      <Band
        id="education"
        index="06"
        title="Education & languages"
        spy
        meta="2013 — 2021"
      >
        <div className="container">
          {cvEducation.map((edu, i) => (
            <div
              key={edu.degree}
              className="rule-row edu-row"
              data-reveal="row"
              data-reveal-group="education"
            >
              <span className="row-index" aria-hidden="true">
                EDU.{pad2(i + 1)}
              </span>
              <p className="row-key edu-period">[{edu.period}]</p>
              <div className="row-value">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-school">{edu.school}</p>
              </div>
            </div>
          ))}
          <div
            className="rule-row edu-row"
            data-reveal="row"
            data-reveal-group="education"
          >
            <span className="row-index" aria-hidden="true">LANG</span>
            <p className="row-key edu-period">[Languages]</p>
            <p className="row-value edu-school">
              English (fluent) · Italian (native)
            </p>
          </div>
          <p className="cv-back">
            <Link className="text-link" href="/">
              <span className="arrow arrow--left" aria-hidden="true">←</span>{" "}
              Back to index
            </Link>
          </p>
        </div>
      </Band>

      {/* ─── [07] Contact (night-shift band) ─── */}
      <Band
        id="contact"
        index="07"
        title="Contact"
        dark
        spy
        className="contact-strip"
        meta={
          <p className="status-pill">
            <span className="dot" aria-hidden="true" />
            {profile.openTo.status}
          </p>
        }
      >
        <div className="container">
          <p
            className="contact-label"
            data-reveal="rise"
            data-reveal-group="cv-contact"
          >
            [Open to]
          </p>
          <dl
            className="cv-open"
            data-reveal="rise"
            data-reveal-group="cv-contact"
          >
            {cvOpenTo.map((row) => (
              <div key={row.key} className="cv-open-row">
                <dt>[{row.key}]</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <p
            className="contact-label"
            data-reveal="rise"
            data-reveal-group="cv-contact"
          >
            [Email]
          </p>
          <div
            className="contact-email-row"
            data-reveal="rise"
            data-reveal-group="cv-contact"
          >
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <CopyEmailButton email={profile.email} />
          </div>

          <div
            className="contact-socials"
            data-reveal="rise"
            data-reveal-group="cv-contact"
          >
            <Button variant="outline" href={profile.social.github}>
              GitHub{" "}
              <span className="arrow arrow--ne" aria-hidden="true">↗</span>
            </Button>
            <Button variant="outline" href={profile.social.linkedin}>
              LinkedIn{" "}
              <span className="arrow arrow--ne" aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
      </Band>

      <IndexRail items={cvRail} label="CV sections" />
    </div>
  );
}
