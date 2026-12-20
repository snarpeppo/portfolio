import { Clock } from "./Clock";
import { BERLIN } from "@/lib/site";
import { profile } from "@/lib/content";

/**
 * Registro footer: a dark-band base row (© / built-with / live Berlin clock)
 * plus the Berlin colophon and social links. Contact strip lives on pages.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer dark-band">
      <div className="container">
        <div className="footer-base">
          <span>© {year} Gabriele Battistata</span>
          <span className="footer-built">Built with Next.js &amp; Tailwind</span>
          <Clock variant="footer" ariaHidden />
        </div>
        <p className="footer-colophon">
          <span>
            Berlin, DE ({BERLIN.coordinatesCompact})
          </span>
          <span aria-hidden="true">·</span>
          <span>Designed &amp; printed in Berlin — layer by layer.</span>
          <span aria-hidden="true">·</span>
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
        </p>
      </div>
    </footer>
  );
}
