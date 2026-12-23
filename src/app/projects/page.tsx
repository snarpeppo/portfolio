import type { Metadata } from "next";
import { Band } from "@/components/ui/Band";
import { BrandText } from "@/components/ui/BrandText";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { IndexRail, type IndexRailItem } from "@/components/ui/IndexRail";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { cssVars, formatTags, pad2 } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { profile, projects } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected builds by Gabriele Battistata: Legacy-Data RAG Copilot, an eval-gated RAG copilot in Python, and clientScraper, a lead-generation tool — documented as spec sheets.",
  path: "/projects",
});

const liveCount = projects.filter((project) => project.links.live).length;
const openSourceCount = projects.filter(
  (project) => !project.links.live && project.links.github
).length;
const projectYears = projects.map((project) => Number(project.year));
const minYear = Math.min(...projectYears);
const maxYear = Math.max(...projectYears);
const yearsRange =
  minYear === maxYear ? String(minYear) : `${minYear} — ${maxYear}`;
const statusSummary = [
  liveCount > 0 ? `${pad2(liveCount)} Live` : null,
  openSourceCount > 0 ? `${pad2(openSourceCount)} Open source` : null,
]
  .filter(Boolean)
  .join(" · ");

const railItems: IndexRailItem[] = projects.map((project, i) => ({
  id: project.slug,
  index: pad2(i + 1),
  label: project.title,
}));

export default function ProjectsPage() {
  return (
    <>
      {/* ─── Page head ─── */}
      <div className="meta-band">
        <div className="container meta-band-inner">
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 60 })}
          >
            <span className="meta-key">[Index]</span>{" "}
            <span className="meta-val">{pad2(projects.length)} Projects</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 110 })}
          >
            <span className="meta-key">[Status]</span>{" "}
            <span className="meta-val">{statusSummary}</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 160 })}
          >
            <span className="meta-key">[Years]</span>{" "}
            <span className="meta-val">{yearsRange}</span>
          </p>
        </div>
      </div>

      <div className="container page-head">
        <div className="page-title-row">
          <h1
            className="page-title"
            id="page-title"
            data-load="rise"
            style={cssVars({ "--d": 120 })}
          >
            Projects
          </h1>
          <p
            className="page-count"
            aria-hidden="true"
            data-load="rise"
            style={cssVars({ "--d": 200 })}
          >
            ({pad2(projects.length)})
          </p>
        </div>
        <p
          className="page-sub body-lg"
          data-load="rise"
          style={cssVars({ "--d": 240 })}
        >
          Two selected builds: an eval-gated RAG copilot over synthetic legacy
          materials data, and a lead-generation tool for businesses without a
          proper website.
        </p>
      </div>

      {/* ─── Index table ─── */}
      <nav
        className="ptable-wrap"
        id="index"
        aria-label="Projects index"
        data-load="rule"
        style={cssVars({ "--d": 280 })}
      >
        <div
          className="ptable ptable-head bleed-row"
          aria-hidden="true"
          data-load="rise"
          style={cssVars({ "--d": 320 })}
        >
          <span>#</span>
          <span>Project</span>
          <span>Stack</span>
          <span>Year</span>
          <span>Status</span>
          <span className="ptable-arrow">→</span>
        </div>

        {projects.map((project, i) => {
          const isLive = Boolean(project.links.live);
          const status = isLive ? "Live" : "Open source";
          const dotClass = isLive ? "dot" : "dot dot--source";
          const stackLabel = project.stack.join(" · ");

          return (
            <a
              key={project.slug}
              className="ptable ptable-row bleed-row"
              href={`#${project.slug}`}
              data-load="rise"
              style={cssVars({ "--d": 360 + i * 50 })}
            >
              <span className="ptable-num">{pad2(i + 1)}</span>
              <span className="ptable-project">
                <span className="ptable-title">
                  <BrandText text={project.title} />
                </span>
                <span className="ptable-sub">
                  <span>{stackLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="ptable-sub-status">
                    <span className={dotClass} aria-hidden="true" />
                    {status}
                  </span>
                </span>
              </span>
              <span className="ptable-stack">{stackLabel}</span>
              <span className="ptable-year">{project.year}</span>
              <span className="ptable-status">
                <span className={dotClass} aria-hidden="true" />
                {status}
              </span>
              <span className="ptable-arrow" aria-hidden="true">
                →
              </span>
            </a>
          );
        })}
      </nav>

      {/* ─── Break: index → spec sheets ─── */}
      <div className="sheets-intro" data-reveal="band">
        <div className="container">
          <p className="sheets-intro-inner" data-reveal="rise">
            <span className="sheets-intro-key">[Spec sheets]</span>
            <span className="sheets-intro-meta" aria-hidden="true">
              01 — {pad2(projects.length)}
            </span>
          </p>
        </div>
      </div>

      {/* ─── Project spec sheets ─── */}
      {projects.map((project, i) => {
        const specReveal = {
          "data-reveal": "rise",
          "data-reveal-group": `sheet-${i + 1}`,
          "data-reveal-delay": "100",
        } as const;
        const headGroup = `sheet-head-${i + 1}`;
        const titleId = `sheet-${project.slug}-title`;
        const hasLive = Boolean(project.links.live);
        const primaryHref = project.links.live ?? project.links.github;
        const primaryLabel = hasLive ? "Visit live site" : "View on GitHub";
        const specRows = [
          { label: "Role", value: project.role },
          { label: "Timeline", value: project.timeline },
          { label: "Result", value: project.result },
        ].filter(
          (row): row is { label: string; value: string } =>
            typeof row.value === "string" && row.value.length > 0
        );

        return (
          <section
            key={project.slug}
            id={project.slug}
            className="project-sheet"
            data-reveal="band"
            data-spy-section=""
            aria-labelledby={titleId}
          >
            <div className="container">
              <div className="sheet-head">
                <h2
                  className="sheet-title"
                  id={titleId}
                  data-reveal="rise"
                  data-reveal-group={headGroup}
                >
                  <span className="band-index">[{pad2(i + 1)}]</span>{" "}
                  <BrandText text={project.title} />{" "}
                  <span className="sheet-year">· {project.year}</span>
                </h2>
                <p
                  className="sheet-links"
                  data-reveal="rise"
                  data-reveal-group={headGroup}
                >
                  {project.links.live ? (
                    <a
                      className="text-link"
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
                      className="text-link"
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub{" "}
                      <span className="arrow arrow--ne" aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </p>
              </div>

              <div className="sheet-grid">
                <figure className="sheet-media" data-reveal="media">
                  <ProjectMedia project={project} index={i} />
                </figure>

                <div className="sheet-spec">
                  <p className="sheet-lead" {...specReveal}>
                    {project.description}
                  </p>

                  <h3 className="spec-label" {...specReveal}>
                    Details
                  </h3>
                  <ol className="detail-list" {...specReveal}>
                    {project.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="detail-row">
                        <span className="detail-num" aria-hidden="true">
                          {pad2(detailIndex + 1)}
                        </span>
                        <span className="detail-text">{detail}</span>
                      </li>
                    ))}
                  </ol>

                  {specRows.length > 0 ? (
                    <dl className="spec-list" {...specReveal}>
                      {specRows.map((row) => (
                        <div key={row.label} className="spec-row">
                          <dt>{row.label}</dt>
                          <dd>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  <h3 className="spec-label" {...specReveal}>
                    Stack
                  </h3>
                  <ul
                    className="tokens"
                    aria-label={`${project.title} stack`}
                    {...specReveal}
                  >
                    {formatTags(project.tags).map((tag) => (
                      <Chip key={tag} as="li">
                        {tag}
                      </Chip>
                    ))}
                  </ul>

                  <div className="sheet-actions" {...specReveal}>
                    {primaryHref ? (
                      <Button variant="accent" href={primaryHref}>
                        {primaryLabel}{" "}
                        <span className="arrow arrow--ne" aria-hidden="true">↗</span>
                      </Button>
                    ) : null}
                    <Button variant="outline" href="#index">
                      Back to index{" "}
                      <span className="arrow arrow--up" aria-hidden="true">↑</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ─── Contact strip ─── */}
      <Band
        id="contact"
        index="06"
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
          <div className="contact-strip-row">
            <a
              className="contact-email"
              href={`mailto:${profile.email}`}
              data-reveal="rise"
              data-reveal-group="contact"
            >
              {profile.email}
            </a>
            <div
              className="contact-strip-socials"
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
        </div>
      </Band>

      <IndexRail items={railItems} label="Project sections" />
    </>
  );
}
