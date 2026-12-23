import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Band } from "@/components/ui/Band";
import { BrandText } from "@/components/ui/BrandText";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { IndexRail, type IndexRailItem } from "@/components/ui/IndexRail";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { SpecimenRack } from "@/components/ui/SpecimenRack";
import { getTechIcon } from "@/lib/tech-icons";
import { cssVars, formatTags, pad2 } from "@/lib/format";
import { pageMetadata, SITE_DESCRIPTION } from "@/lib/metadata";
import { BERLIN } from "@/lib/site";
import { profile, projects, profileImages } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: null,
  description: SITE_DESCRIPTION,
  path: "/",
});

const homeRail: IndexRailItem[] = [
  { id: "profile", index: "01", label: "Profile" },
  { id: "stack", index: "02", label: "Stack" },
  { id: "work", index: "03", label: "Work log" },
  { id: "builds", index: "04", label: "Selected builds" },
  { id: "education", index: "05", label: "Education" },
  { id: "contact", index: "06", label: "Contact" },
];

// The hero statement + tagline are the two halves of profile.tagline.
const [statementRaw, taglineRest] = profile.tagline.split(" — ");
const statement = statementRaw.endsWith(".") ? statementRaw : `${statementRaw}.`;
const heroTagline = `— ${taglineRest}`;
const statementWords = statement.split(" ");
const accentFrom = Math.max(
  0,
  statementWords.findIndex((word) => word.toLowerCase().startsWith("digitize"))
);

const skillRows = Object.entries(profile.skills);
const skillCount = skillRows.reduce((total, [, items]) => total + items.length, 0);
const yearsValue = Number.parseInt(profile.yearsOfExperience, 10) || 5;
const yearsSuffix = profile.yearsOfExperience.includes("+") ? "+" : "";
const firstRole = profile.experience[0];
const lastRole = profile.experience[profile.experience.length - 1];
const startYear = lastRole.period.match(/\d{4}/)?.[0] ?? "2020";
const workMeta = `${startYear} — Present · ${firstRole.company}`;
const openToTerms = `${profile.openTo.work} · ${profile.openTo.eligibility} · ${profile.openTo.notice}' notice · ${profile.openTo.languages}`;

// Flatten the work log once so ledger numbers (EXP.01, PRJ.01, …) are pure.
const experienceLog = (() => {
  let prjCount = 0;
  return profile.experience.map((exp, expIndex) => ({
    role: exp.role,
    company: exp.company,
    context: exp.context,
    period: exp.period,
    expNo: pad2(expIndex + 1),
    projects: exp.projects.map((project) => {
      const title =
        "title" in project && typeof project.title === "string"
          ? project.title
          : null;
      const meta =
        "meta" in project && typeof project.meta === "string"
          ? project.meta
          : null;
      if (title) prjCount += 1;
      return {
        title,
        meta,
        prjNo: title ? pad2(prjCount) : null,
        items: project.items,
      };
    }),
  }));
})();

export default function Home() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="meta-band">
          <div className="container meta-band-inner">
            <p
              className="meta-cell"
              data-load="rise"
              style={cssVars({ "--d": 60 })}
            >
              <span className="meta-key">[Location]</span>{" "}
              <span className="meta-val">
                {BERLIN.city}, {BERLIN.country} ({BERLIN.coordinatesCompact})
              </span>
            </p>
            <p
              className="meta-cell"
              data-load="rise"
              style={cssVars({ "--d": 110 })}
            >
              <span className="meta-key">[Role]</span>{" "}
              <span className="meta-val">{profile.role}</span>
            </p>
            <p
              className="meta-cell"
              data-load="rise"
              style={cssVars({ "--d": 160 })}
            >
              <span className="meta-key">[Experience]</span>{" "}
              <span className="meta-val">{profile.yearsOfExperience}</span>
            </p>
          </div>
        </div>

        <div className="container hero-grid">
          <div className="hero-copy">
            <p
              className="eyebrow"
              data-load="rise"
              style={cssVars({ "--d": 150 })}
            >
              <span className="eyebrow-index">[00]</span> — Portfolio
            </p>
            <h1 className="hero-statement" id="hero-title">
              {statementWords.map((word, i) => (
                <Fragment key={`${word}-${i}`}>
                  {i > 0 ? " " : null}
                  <span
                    className={`w${i >= accentFrom ? " hero-accent" : ""}`}
                    data-load="word"
                    style={cssVars({ "--d": 180, "--i": i })}
                  >
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p
              className="hero-tagline body-lg"
              data-load="rise"
              style={cssVars({ "--d": 320, "--rise": "10px" })}
            >
              {heroTagline}
            </p>

            <div className="hero-actions">
              <Button
                variant="accent"
                href={`mailto:${profile.email}`}
                data-load="rise"
                style={cssVars({ "--d": 360, "--rise": "8px" })}
              >
                Contact me
              </Button>
              <Button
                variant="outline"
                href="/projects"
                data-load="rise"
                style={cssVars({ "--d": 420, "--rise": "8px" })}
              >
                Projects <span className="arrow" aria-hidden="true">→</span>
              </Button>
              <a
                className="pill pill--outline"
                href="/cv/Gabriele_Battistata_CV.pdf"
                download="Gabriele_Battistata_CV.pdf"
                type="application/pdf"
                aria-label="Download Gabriele Battistata's CV as PDF — 1 page"
                data-load="rise"
                style={cssVars({ "--d": 480, "--rise": "8px" })}
              >
                CV <span className="arrow arrow--down" aria-hidden="true">↓</span>
              </a>
              <span className="hero-links">
                <a
                  className="text-link"
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-load="rise"
                  style={cssVars({ "--d": 540, "--rise": "8px" })}
                >
                  GitHub <span className="arrow arrow--ne" aria-hidden="true">↗</span>
                </a>
                <a
                  className="text-link"
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-load="rise"
                  style={cssVars({ "--d": 600, "--rise": "8px" })}
                >
                  LinkedIn <span className="arrow arrow--ne" aria-hidden="true">↗</span>
                </a>
              </span>
            </div>
          </div>

          <div className="hero-aside">
            <SpecimenRack images={profileImages} />
          </div>
        </div>

        <div className="human-row">
          <div className="container">
            <div
              className="rule-row human-row-inner"
              data-reveal="row"
            >
              <span className="row-index" aria-hidden="true">—</span>
              <p className="row-key">[Off the clock]</p>
              <p className="row-value human-value">
                3D printing · film photography · motorcycles{" "}
                <span className="human-quote">
                  — &ldquo;whenever I can.&rdquo;
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── [01] Profile ─── */}
      <Band
        id="profile"
        index="01"
        title="Profile"
        spy
        meta={
          <p className="band-meta">
            <span className="meta-key">[Role]</span>{" "}
            <span className="meta-val">{profile.role}</span>
          </p>
        }
      >
        <div className="container">
          <div className="profile-grid">
            <div className="stats">
              <div
                className="stat"
                data-reveal="row"
                data-reveal-group="stats"
              >
                <p
                  className="stat-value"
                  data-count={yearsValue}
                  data-count-suffix={yearsSuffix}
                >
                  {yearsValue}
                  {yearsSuffix}
                </p>
                <p className="stat-key">[Years in software]</p>
              </div>
              <div
                className="stat"
                data-reveal="row"
                data-reveal-group="stats"
              >
                <p className="stat-value">Enterprise</p>
                <p className="stat-key">[Stellantis/FIAT delivery]</p>
              </div>
              <div
                className="stat"
                data-reveal="row"
                data-reveal-group="stats"
              >
                <p className="stat-value">Applied AI</p>
                <p className="stat-key">[Open-source RAG copilot]</p>
              </div>
            </div>

            <div className="bio">
              <p
                className="bio-label"
                data-reveal="rise"
                data-reveal-group="bio"
              >
                [Bio]
              </p>
              <p
                className="bio-lead"
                data-reveal="rise"
                data-reveal-group="bio"
              >
                {profile.bioIntro[0]}
              </p>
              {[...profile.bioIntro.slice(1), ...profile.bio].map(
                (paragraph, i) => (
                  <p
                    key={i}
                    className="bio-body"
                    data-reveal="rise"
                    data-reveal-group="bio"
                  >
                    {paragraph}
                  </p>
                )
              )}
            </div>
          </div>
        </div>
      </Band>

      {/* ─── [02] Stack ─── */}
      <Band
        id="stack"
        index="02"
        title="Stack"
        spy
        meta={`${pad2(skillRows.length)} categories · ${skillCount} tools`}
      >
        <div className="container">
          <ul className="rows">
            {skillRows.map(([category, skills], i) => (
              <li
                key={category}
                className="rule-row stack-row"
                data-reveal="row"
                data-reveal-group="stack"
              >
                <span className="row-index" aria-hidden="true">
                  {pad2(i + 1)}
                </span>
                <div className="row-key">
                  <span className="stack-name">{category}</span>
                  <span className="stack-count">
                    {pad2(skills.length)} skills
                  </span>
                </div>
                <ul
                  className="tokens row-value"
                  aria-label={`${category} skills`}
                >
                  {skills.map((skill) => (
                    <Chip
                      key={skill}
                      as="li"
                      icon={getTechIcon(skill)}
                    >
                      <BrandText text={skill} />
                    </Chip>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {/* ─── [03] Work log ─── */}
      <Band id="work" index="03" title="Work log" spy meta={workMeta}>
        <div className="container">
          <div className="log">
            {experienceLog.map((exp, expIndex) => (
              <Fragment key={`${exp.role}-${expIndex}`}>
                <div
                  className="rule-row log-row log-role"
                  data-reveal="row"
                  data-reveal-group="log"
                >
                  <span className="row-index" aria-hidden="true">
                    EXP.{exp.expNo}
                  </span>
                  <p className="row-key log-period">[{exp.period}]</p>
                  <h3 className="row-value log-title">
                    {exp.role}{" "}
                    <span className="log-company">— {exp.company}</span>
                    {exp.context ? (
                      <span className="log-context">{exp.context}</span>
                    ) : null}
                  </h3>
                </div>

                {exp.projects.map((project, projectIndex) => (
                  <Fragment key={projectIndex}>
                    {project.title && project.prjNo ? (
                      <div
                        className="rule-row log-row log-project"
                        data-reveal="row"
                        data-reveal-group="log"
                      >
                        <span className="row-index" aria-hidden="true">
                          PRJ.{project.prjNo}
                        </span>
                        <h4 className="row-key log-project-title">
                          {project.title}
                        </h4>
                        {project.meta ? (
                          <p className="row-value log-project-meta">
                            {project.meta}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {project.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="rule-row log-row log-sub"
                        data-reveal="row"
                        data-reveal-group="log"
                      >
                        <span className="row-index" aria-hidden="true" />
                        <span className="row-key log-dash" aria-hidden="true">
                          —
                        </span>
                        <p className="row-value log-bullet">{item}</p>
                      </div>
                    ))}
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </Band>

      {/* ─── [04] Selected builds ─── */}
      <Band
        id="builds"
        index="04"
        title="Selected builds"
        spy
        meta={
          <Link className="arrow-link" href="/projects">
            All projects <span className="arrow" aria-hidden="true">→</span>
          </Link>
        }
      >
        <nav className="index-table" aria-label="Selected builds index">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects#${project.slug}`}
              className="index-row bleed-row"
              data-reveal="row"
              data-reveal-group="index"
            >
              <span className="index-num">[{pad2(i + 1)}]</span>
              <span className="index-title">
                <BrandText text={project.title} />
              </span>
              <span className="index-meta">
                {project.kind} · {project.year}
              </span>
              <span className="index-view">
                View <span className="arrow" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </nav>

        <div className="container plates">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            const plateReveal = {
              "data-reveal": "rise",
              "data-reveal-group": `plate-${i + 1}`,
              "data-reveal-delay": "100",
            } as const;
            const plateTitleId = `plate-${project.slug}-title`;

            return (
              <article
                key={project.slug}
                className={`plate${flip ? " plate--flip" : ""}`}
                aria-labelledby={plateTitleId}
              >
                <div className="plate-media" data-reveal="media">
                  <ProjectMedia project={project} index={i} />
                </div>

                <div className="plate-spec">
                  <p className="plate-code" {...plateReveal}>
                    PL. {pad2(i + 1)}
                  </p>
                  <h3
                    className="plate-title"
                    id={plateTitleId}
                    {...plateReveal}
                  >
                    <BrandText text={project.title} />
                  </h3>
                  <p className="plate-desc" {...plateReveal}>
                    {project.description}
                  </p>

                  <dl className="spec-list" {...plateReveal}>
                    <div className="spec-row">
                      <dt>Year</dt>
                      <dd>{project.year}</dd>
                    </div>
                    <div className="spec-row">
                      <dt>Stack</dt>
                      <dd>{formatTags(project.tags).join(" · ")}</dd>
                    </div>
                    <div className="spec-row">
                      <dt>Links</dt>
                      <dd>
                        <span className="spec-links">
                          {project.links.live ? (
                            <a
                              className="spec-link"
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Live site{" "}
                              <span className="arrow arrow--ne" aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                          {project.links.github ? (
                            <a
                              className="spec-link"
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              GitHub{" "}
                              <span className="arrow arrow--ne" aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="plate-actions" {...plateReveal}>
                    <Button variant="accent" href={`/projects#${project.slug}`}>
                      Open project{" "}
                      <span className="arrow" aria-hidden="true">→</span>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Band>

      {/* ─── [05] Education ─── */}
      <Band id="education" index="05" title="Education" spy>
        <div className="container">
          {profile.education.map((edu, i) => (
            <div
              key={`${edu.degree}-${i}`}
              className="rule-row edu-row"
              data-reveal="row"
            >
              <span className="row-index" aria-hidden="true">
                EDU.{pad2(i + 1)}
              </span>
              <p className="row-key edu-period">[{edu.period}]</p>
              <div className="row-value">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-school">{edu.school}</p>
                {edu.note ? <p className="edu-note">{edu.note}</p> : null}
              </div>
            </div>
          ))}
        </div>
      </Band>

      {/* ─── [06] Contact (night-shift band) ─── */}
      <Band
        id="contact"
        index="06"
        title="Contact"
        dark
        spy
        className="contact-band"
        meta={
          <p className="status-pill">
            <span className="dot" aria-hidden="true" />
            {profile.openTo.status}
          </p>
        }
      >
        <div className="container">
          <div
            className="contact-open"
            data-reveal="rise"
            data-reveal-group="contact"
          >
            <p className="contact-label">[Open to]</p>
            <p className="contact-open-roles">{profile.openTo.roles}</p>
            <p className="contact-open-terms">{openToTerms}</p>
          </div>

          <p
            className="contact-label"
            data-reveal="rise"
            data-reveal-group="contact"
          >
            [Email]
          </p>
          <div
            className="contact-email-row"
            data-reveal="rise"
            data-reveal-group="contact"
          >
            <a
              className="contact-email"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            <CopyEmailButton email={profile.email} />
          </div>

          <div
            className="contact-socials"
            data-reveal="rise"
            data-reveal-group="contact"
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

      <IndexRail items={homeRail} />
    </>
  );
}
