"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const subscribe = () => () => {};
const getSnapshot = () => new Date().getFullYear();

const socialLinks = [
  { label: "GitHub", href: "https://github.com/snarpeppo" },
  { label: "LinkedIn", href: "https://linkedin.com/in/gabriele-battistata" },
];

export function Footer() {
  const year = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return (
    <footer className="border-t border-outline-variant/60">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 px-6 py-12 md:flex-row md:justify-between md:px-8">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <Link href="/" className="text-headline text-heading">
            Portfolio<span className="text-primary">.</span>
          </Link>
          <p className="text-body text-on-surface-variant">
            Built with Next.js &amp; Tailwind CSS
          </p>
          <p className="text-body text-on-surface-variant">
            Designed &amp; printed in Turin — layer by layer.
          </p>
        </div>

        <div className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label text-on-surface-variant underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-body text-on-surface-variant">
          &copy; {year} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
