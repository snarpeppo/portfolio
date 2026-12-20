"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const COUNT_DURATION = 720;
const COUNT_DELAY = 140;
const ANNOUNCE_MS = 1600;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Registro's single motion module (mounted once in the root layout).
 * Owns:
 *  - two shared IntersectionObservers (reveal/count-up + section spy)
 *  - the rAF-throttled header scroll-progress line
 *  - count-up for [data-count] elements
 *  - IndexRail active link / on-dark inversion / tooltip announcement
 * Re-initialises on route change; any failure removes `.js` so all content
 * (hidden only under `.js`) becomes visible.
 */
export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      root.classList.remove("js");
      return;
    }

    const cleanups: Array<() => void> = [];
    let cancelled = false;
    let revealObserver: IntersectionObserver | null = null;
    let spyObserver: IntersectionObserver | null = null;
    const countTimers = new Set<number>();
    const countRafs = new Set<number>();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // The pre-paint script schedules removal of `.js` unless this module
    // signals ready within ~2.8s. Re-add `.js` in case it arrived late.
    root.classList.add("js");
    root.setAttribute("data-motion-ready", "");

    const abort = () => {
      root.classList.remove("js");
      root.removeAttribute("data-motion-ready");
      revealObserver?.disconnect();
      spyObserver?.disconnect();
      cancelled = true;
    };

    try {
      const isReducedMotion = () =>
        reduceMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      /* ---------- Stagger groups + base delays (set up-front, DOM order) ---------- */
      const groupCounts = new Map<string, number>();
      document
        .querySelectorAll<HTMLElement>("[data-reveal-group]")
        .forEach((el) => {
          const name = el.dataset.revealGroup || "group";
          const next = groupCounts.get(name) ?? 0;
          el.style.setProperty("--i", String(Math.min(next, 6)));
          groupCounts.set(name, next + 1);
        });

      document
        .querySelectorAll<HTMLElement>("[data-reveal-delay]")
        .forEach((el) => {
          const delay = Number(el.dataset.revealDelay);
          if (Number.isFinite(delay) && delay > 0) {
            el.style.setProperty("--d", String(delay));
          }
        });

      /* ---------- Count-up (only used by the 5+ stat) ---------- */
      const startCount = (el: HTMLElement) => {
        const target = Number(el.getAttribute("data-count"));
        if (!Number.isFinite(target)) return;
        const suffix = el.getAttribute("data-count-suffix") ?? "";
        const finalText = `${Math.round(target)}${suffix}`;

        if (isReducedMotion()) {
          el.textContent = finalText;
          return;
        }

        const timer = window.setTimeout(() => {
          countTimers.delete(timer);
          if (cancelled) return;
          const start = performance.now();
          const step = (now: number) => {
            if (cancelled) return;
            const progress = Math.min(1, (now - start) / COUNT_DURATION);
            el.textContent = `${Math.round(target * easeOutCubic(progress))}${suffix}`;
            if (progress < 1) {
              const id = requestAnimationFrame(step);
              countRafs.add(id);
            } else {
              el.textContent = finalText;
            }
          };
          const id = requestAnimationFrame(step);
          countRafs.add(id);
        }, COUNT_DELAY);
        countTimers.add(timer);
      };

      /* ---------- Reveal observer: [data-reveal], [data-count] ---------- */
      const revealTargets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]")
      );

      if (revealTargets.length) {
        revealObserver = new IntersectionObserver(
          (entries, observer) => {
            try {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const el = entry.target as HTMLElement;
                el.classList.add("is-in");
                observer.unobserve(el);
                if (el.hasAttribute("data-count")) startCount(el);
              }
            } catch {
              abort();
            }
          },
          { rootMargin: "0px 0px -10% 0px", threshold: 0 }
        );
        revealTargets.forEach((el) => revealObserver?.observe(el));
      }

      /* ---------- Scroll-spy + IndexRail ---------- */
      const spySections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-spy-section]")
      );
      const rail = document.querySelector<HTMLElement>("[data-index-rail]");
      let maxScroll = 0;
      let syncSpyOnScroll: (() => void) | null = null;

      if (rail && spySections.length) {
        const railLinks = Array.from(
          rail.querySelectorAll<HTMLAnchorElement>("[data-spy-target]")
        );
        const visible = new Set<Element>();
        let lastAnnouncedId: string | null = null;
        let announceTimer: number | null = null;

        const announce = (link: HTMLAnchorElement) => {
          railLinks.forEach((l) => l.classList.remove("is-announcing"));
          link.classList.add("is-announcing");
          if (announceTimer !== null) window.clearTimeout(announceTimer);
          announceTimer = window.setTimeout(() => {
            link.classList.remove("is-announcing");
            announceTimer = null;
          }, ANNOUNCE_MS);
          countTimers.add(announceTimer);
        };

        const applySpy = (section: HTMLElement) => {
          rail.classList.add("is-visible");
          rail.toggleAttribute("data-on-dark", section.classList.contains("dark-band"));
          const id = section.id;
          const matching = railLinks.find((link) => link.dataset.spyTarget === id);
          if (!matching) {
            // Dark contact strip (etc.) with no rail link: invert the rail and
            // clear the active link so nothing claims to be current.
            railLinks.forEach((link) => {
              link.removeAttribute("aria-current");
              link.classList.remove("is-announcing");
            });
            lastAnnouncedId = null;
            if (announceTimer !== null) {
              window.clearTimeout(announceTimer);
              announceTimer = null;
            }
            return;
          }
          railLinks.forEach((link) => {
            if (link === matching) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
          if (lastAnnouncedId !== id) {
            lastAnnouncedId = id;
            announce(matching);
          }
        };

        const computeActive = (): HTMLElement | null => {
          // Active = last intersecting section in DOM order.
          let active: HTMLElement | null = null;
          for (const section of spySections) {
            if (visible.has(section)) active = section;
          }
          return active;
        };

        const applyActive = () => {
          // At the very bottom a short last section (e.g. /projects contact
          // strip) may sit below the spy band — treat it as active so the rail
          // still inverts over the dark strip.
          const atBottom =
            maxScroll > 0 && (window.scrollY || window.pageYOffset || 0) >= maxScroll - 1;
          const active = atBottom
            ? spySections[spySections.length - 1]
            : computeActive();
          if (active) applySpy(active);
        };
        syncSpyOnScroll = applyActive;

        spyObserver = new IntersectionObserver(
          (entries) => {
            try {
              for (const entry of entries) {
                if (entry.isIntersecting) visible.add(entry.target);
                else visible.delete(entry.target);
              }
              applyActive();
            } catch {
              abort();
            }
          },
          { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
        );
        spySections.forEach((section) => spyObserver?.observe(section));

        cleanups.push(() => {
          if (announceTimer !== null) window.clearTimeout(announceTimer);
        });
      }

      /* ---------- Header scroll-progress line + bottom spy check ---------- */
      const progress = document.querySelector<HTMLElement>("[data-scroll-progress]");
      if (progress || syncSpyOnScroll) {
        let rafId: number | null = null;

        const measure = () => {
          maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
        };

        const update = () => {
          rafId = null;
          const y = window.scrollY || window.pageYOffset || 0;
          if (progress) {
            const value = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
            progress.style.transform = `scaleX(${value})`;
          }
          syncSpyOnScroll?.();
        };

        const onScroll = () => {
          if (rafId === null) rafId = requestAnimationFrame(update);
        };

        const onResize = () => {
          measure();
          update();
        };

        measure();
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);

        let resizeObserver: ResizeObserver | null = null;
        if ("ResizeObserver" in window) {
          resizeObserver = new ResizeObserver(() => {
            measure();
            update();
          });
          resizeObserver.observe(document.body);
        }

        cleanups.push(() => {
          if (rafId !== null) cancelAnimationFrame(rafId);
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onResize);
          resizeObserver?.disconnect();
        });
      }

      cleanups.push(() => {
        cancelled = true;
        revealObserver?.disconnect();
        spyObserver?.disconnect();
        countTimers.forEach((id) => window.clearTimeout(id));
        countRafs.forEach((id) => cancelAnimationFrame(id));
        countTimers.clear();
        countRafs.clear();
      });
    } catch {
      abort();
      cleanups.forEach((fn) => fn());
      return;
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
