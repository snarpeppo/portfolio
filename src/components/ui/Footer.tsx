import Link from "next/link";
import { Clock } from "./Clock";
import { BERLIN, LAST_UPDATED } from "@/lib/site";
import { profile } from "@/lib/content";

/**
 * Registro footer: a dark-band base row (© / updated + built-with / live
 * Berlin clock) plus the Berlin colophon and footer links.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer dark-band">
      <div className="container">
        <div className="footer-base">
          <span>© {year} Gabriele Battistata</span>
          <span className="footer-built">
            Updated {LAST_UPDATED} · Built with Next.js, TypeScript &amp;
            Tailwind
          </span>
          <Clock variant="footer" ariaHidden />
        </div>
        <div className="footer-colophon">
          <p className="footer-colophon-meta">
            <span>
              Berlin, DE ({BERLIN.coordinatesCompact})
            </span>
            <span aria-hidden="true">·</span>
            <span>Designed &amp; printed in Berlin — layer by layer.</span>
          </p>
          <nav className="footer-links" aria-label="Footer">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <Link href="/cv">
              CV <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
