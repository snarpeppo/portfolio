"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

/* ─── External theme store (localStorage + OS preference backed) ─── */
let currentTheme: Theme = "light";
let themeInitialized = false;
const themeListeners = new Set<() => void>();

function readStoredTheme(): Theme {
  // The inline theme script in layout.tsx already validated localStorage
  // (garbage → matchMedia fallback), applied .dark, and recorded the
  // resolved value as data-theme on <html> before first paint. Reading
  // that attribute here keeps the toggle consistent with what is on
  // screen — no re-derivation, no double application.
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function ensureThemeInitialized() {
  if (!themeInitialized) {
    currentTheme = readStoredTheme();
    themeInitialized = true;
  }
}

function subscribeToTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

function setStoredTheme(next: Theme) {
  currentTheme = next;
  themeInitialized = true;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage may be unavailable (e.g. private mode) — theme still applies for the session.
  }
  themeListeners.forEach((listener) => listener());
}

function getThemeSnapshot(): Theme {
  ensureThemeInitialized();
  return currentTheme;
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

/* ─── Provider ─── */
const mountedSubscribe = () => () => {};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  // Client-only "mounted" flag: false during SSR/hydration, true after.
  const mounted = useSyncExternalStore(
    mountedSubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setStoredTheme(theme === "light" ? "dark" : "light");
  };

  // Prevent flash of wrong theme
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
