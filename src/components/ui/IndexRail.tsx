import { BrandText } from "./BrandText";

export interface IndexRailItem {
  /** Target section id (must match a [data-spy-section] element). */
  id: string;
  /** Ledger number shown on the pill: "01", "02", … */
  index: string;
  /** Tooltip label shown on hover / focus / announce. */
  label: string;
}

interface IndexRailProps {
  items: IndexRailItem[];
  label?: string;
}

/**
 * Fixed right-gutter index rail. Purely presentational: MotionController
 * owns scroll-spy state (aria-current, .is-visible, data-on-dark).
 * Hidden below 1200px and never shown without JS (visibility: hidden).
 */
export function IndexRail({ items, label = "Section index" }: IndexRailProps) {
  return (
    <nav className="index-rail" data-index-rail aria-label={label}>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="rail-link"
          data-spy-target={item.id}
        >
          <span className="rail-label">
            <BrandText text={item.label} />
          </span>
          <span className="rail-num">[{item.index}]</span>
        </a>
      ))}
    </nav>
  );
}
