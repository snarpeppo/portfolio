import type { ReactNode } from "react";

interface BandProps {
  id?: string;
  /** Bracket index rendered in accent mono: [01] */
  index?: string;
  title: ReactNode;
  /** String renders as a `.band-meta` line; a node (e.g. arrow link) renders as-is. */
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Use night-shift tokens (contact band / contact strip). */
  dark?: boolean;
  /** Register as a scroll-spy target for the IndexRail. */
  spy?: boolean;
  headingId?: string;
}

/**
 * Numbered ledger band: full-bleed top rule (drawn on scroll), bracket index
 * + title, optional meta line, then page-composed children (contained or
 * full-bleed as needed). The band top rule is a ::before host for the reveal
 * engine; children are never auto-wrapped so index tables can bleed.
 */
export function Band({
  id,
  index,
  title,
  meta,
  children,
  className = "",
  dark = false,
  spy = false,
  headingId,
}: BandProps) {
  const classes = ["band", dark ? "dark-band" : "", className]
    .filter(Boolean)
    .join(" ");
  const titleId =
    headingId ??
    (id ? `${id}-title` : undefined);

  return (
    <section
      id={id}
      className={classes}
      aria-labelledby={titleId}
      data-reveal="band"
      data-spy-section={spy ? "" : undefined}
    >
      <div className="container">
        <div className="band-head" data-reveal="rise">
          <h2 className="band-title" id={titleId}>
            {index ? <span className="band-index">[{index}]</span> : null}
            {title}
          </h2>
          {typeof meta === "string" && meta.length > 0 ? (
            <p className="band-meta">{meta}</p>
          ) : meta ? (
            <div className="band-aside">{meta}</div>
          ) : null}
        </div>
      </div>
      {children}
    </section>
  );
}
