"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type TransitionEvent,
} from "react";
import { useTheme } from "./ThemeProvider";
import { Clock } from "./Clock";
import { Logo3DLoader } from "./Logo3DLoader";
import { Button } from "./Button";
import { cssVars } from "@/lib/format";

const navLinks = [
  { href: "/", label: "Index" },
  { href: "/projects", label: "Projects" },
  { href: "/models", label: "Models" },
  { href: "/cv", label: "CV" },
];

type MenuState = "closed" | "opening" | "open" | "closing";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Nav({ email }: { email: string }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const [menuState, setMenuState] = useState<MenuState>("closed");
  const menuStateRef = useRef<MenuState>("closed");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openRafRef = useRef<number | null>(null);
  const returnFocusRef = useRef(false);

  const setMenu = useCallback((next: MenuState) => {
    menuStateRef.current = next;
    setMenuState(next);
  }, []);

  const clearTimers = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRafRef.current !== null) {
      window.cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
  }, []);

  const finishClose = useCallback(
    (returnFocus: boolean) => {
      clearTimers();
      setMenu("closed");
      returnFocusRef.current = false;
      if (returnFocus) buttonRef.current?.focus();
    },
    [clearTimers, setMenu]
  );

  const openMenu = useCallback(() => {
    clearTimers();
    returnFocusRef.current = false;
    if (prefersReducedMotion()) {
      setMenu("open");
      return;
    }
    setMenu("opening");
    openRafRef.current = window.requestAnimationFrame(() => {
      openRafRef.current = window.requestAnimationFrame(() => {
        openRafRef.current = null;
        setMenu("open");
      });
    });
  }, [clearTimers, setMenu]);

  const closeMenu = useCallback(
    (returnFocus = false, immediate = false) => {
      if (menuStateRef.current === "closed") return;
      clearTimers();
      returnFocusRef.current = returnFocus;
      if (immediate || prefersReducedMotion()) {
        finishClose(returnFocus);
        return;
      }
      setMenu("closing");
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null;
        finishClose(returnFocus);
      }, 220);
    },
    [clearTimers, finishClose, setMenu]
  );

  const toggleMenu = () => {
    const current = menuStateRef.current;
    if (current === "closed" || current === "closing") openMenu();
    else closeMenu(false);
  };

  const onMenuTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "opacity") return;
    if (menuStateRef.current === "closing") finishClose(returnFocusRef.current);
  };

  // Keep the ref in sync with state (including render-phase resets).
  useEffect(() => {
    menuStateRef.current = menuState;
  }, [menuState]);

  // Close synchronously when the route changes (render-phase reset).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (menuState !== "closed") setMenuState("closed");
  }

  // Escape closes the sheet and returns focus to the toggle.
  useEffect(() => {
    if (menuState === "closed") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      closeMenu(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuState, closeMenu]);

  // Close without animating when crossing to the desktop header.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 981px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu(false, true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [closeMenu]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const menuOpen = menuState === "open" || menuState === "opening";
  const menuItems = [
    { href: "/", label: "Index", external: false },
    { href: "/projects", label: "Projects", external: false },
    { href: "/models", label: "Models", external: false },
    { href: "/cv", label: "CV", external: false },
    { href: `mailto:${email}`, label: "Contact", external: true },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const themeLabel = `Switch to ${theme === "light" ? "dark" : "light"} mode`;

  return (
    <header className="site-header">
      <span
        className="scroll-progress"
        data-scroll-progress=""
        aria-hidden="true"
      />

      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Gabriele Battistata — home"
        >
          <Logo3DLoader size={40} />
          <span className="brand-name">Gabriele Battistata</span>
        </Link>

        <div className="header-clock">
          <Clock variant="full" />
          <Clock variant="compact" ariaHidden />
        </div>

        <div className="header-actions">
          <nav className="site-nav" aria-label="Primary">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            <span className="icon-roll" aria-hidden="true">
              <svg
                className="icon-moon"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <path d="M16.6 12.3A7 7 0 0 1 7.7 3.4a7 7 0 1 0 8.9 8.9Z" />
              </svg>
              <svg
                className="icon-sun"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <circle cx="10" cy="10" r="3.6" />
                <path d="M10 2.2v1.5M10 16.3v1.5M2.2 10h1.5M16.3 10h1.5M4.5 4.5l1.1 1.1M14.4 14.4l1.1 1.1M15.5 4.5l-1.1 1.1M5.6 14.4l-1.1 1.1" />
              </svg>
            </span>
          </button>

          <Button
            variant="accent"
            size="sm"
            href={`mailto:${email}`}
            className="header-cta"
          >
            Contact
          </Button>

          <button
            ref={buttonRef}
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <nav
        className="mobile-menu"
        id="mobile-menu"
        aria-label="Mobile"
        data-state={menuState}
        onTransitionEnd={onMenuTransitionEnd}
      >
        {menuItems.map((item, i) => {
          const style = cssVars({ "--i": i }) as CSSProperties;
          const inner = (
            <>
              <span className="menu-index" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{item.label}</span>
              <span className="menu-arrow" aria-hidden="true">
                {item.external ? "↗" : "→"}
              </span>
            </>
          );
          const active = !item.external && isActive(item.href);
          return item.external ? (
            <a
              key={item.href}
              className="menu-row"
              href={item.href}
              style={style}
              onClick={() => closeMenu(false, true)}
            >
              {inner}
            </a>
          ) : (
            <Link
              key={item.href}
              className="menu-row"
              href={item.href}
              style={style}
              aria-current={active ? "page" : undefined}
              onClick={() => closeMenu(false, true)}
            >
              {inner}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
