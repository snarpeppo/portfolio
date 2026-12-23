import Image from "next/image";
import type { Project } from "@/lib/content";

/**
 * Intrinsic dimensions for project figures (no layout shift). Only builds
 * with a real screenshot live here; everything else renders the data plate.
 */
const PROJECT_IMAGE_DIMS: Record<
  string,
  { width: number; height: number; center?: boolean }
> = {
  "client-scraper": { width: 1632, height: 963 },
};

interface ProjectMediaProps {
  project: Project;
  /** Position in the list: the first figure, when present, loads eagerly. */
  index: number;
}

/**
 * Shared project media (home plates + /projects sheets): the screenshot when
 * the build has one, otherwise a typographic terminal-style "data plate"
 * (real evaluation numbers — no aria-hidden).
 */
export function ProjectMedia({ project, index }: ProjectMediaProps) {
  if (project.image) {
    const dims = PROJECT_IMAGE_DIMS[project.slug] ?? {
      width: 1600,
      height: 900,
    };

    return (
      <Image
        src={project.image}
        alt={project.title}
        width={dims.width}
        height={dims.height}
        sizes="(max-width: 980px) 100vw, 56vw"
        loading={index === 0 ? "eager" : "lazy"}
        decoding="async"
        className={dims.center ? "img-center" : undefined}
      />
    );
  }

  const fallback = project.mediaFallback;
  if (!fallback) return null;

  return (
    <div className="media-fallback">
      <div className="media-fallback-top">
        <span className="media-fallback-tag">No figure</span>
        <span className="media-fallback-tag">[{fallback.tag}]</span>
      </div>
      <div className="media-fallback-panel">
        <p className="media-fallback-prompt">{fallback.command}</p>
        <dl className="media-fallback-rows">
          {fallback.rows.map((row) => (
            <div className="media-fallback-row" key={row.key}>
              <dt>{row.key}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        {fallback.foot ? (
          <p className="media-fallback-foot">{fallback.foot}</p>
        ) : null}
      </div>
    </div>
  );
}
