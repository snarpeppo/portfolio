"use client";

import { useEffect, useState } from "react";
import { BERLIN } from "@/lib/site";

type ClockVariant = "full" | "compact" | "footer";

const PLACEHOLDER = `${BERLIN.city} · --:--:--`;

interface ClockProps {
  /** full: Berlin · HH:MM:SS CET/CEST · compact: no zone · footer: full, hidden from AT */
  variant?: ClockVariant;
  className?: string;
  /** Decorative duplicate clocks (compact header, footer) are hidden from AT. */
  ariaHidden?: boolean;
}

/**
 * Live Berlin clock. DST-aware via Intl (CET/CEST), tick-aligned to the
 * second boundary, refreshed immediately when the tab becomes visible.
 * SSR/static markup shows the placeholder until mounted.
 */
export function Clock({ variant = "full", className = "", ariaHidden = false }: ClockProps) {
  const [text, setText] = useState(PLACEHOLDER);

  useEffect(() => {
    let timeFormat: Intl.DateTimeFormat;
    let zoneFormat: Intl.DateTimeFormat | null = null;

    try {
      timeFormat = new Intl.DateTimeFormat("en-GB", {
        timeZone: BERLIN.timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      });
      zoneFormat = new Intl.DateTimeFormat("en-GB", {
        timeZone: BERLIN.timeZone,
        timeZoneName: "short",
      });
    } catch {
      // Intl/timezone unavailable — keep the Berlin · --:--:-- placeholder.
      return;
    }

    const zoneAbbreviation = (date: Date): string => {
      if (!zoneFormat?.formatToParts) return "";
      try {
        const parts = zoneFormat.formatToParts(date);
        for (const part of parts) {
          if (part.type === "timeZoneName") return part.value;
        }
      } catch {
        // ignore and fall back to no zone suffix
      }
      return "";
    };

    let timer: number | null = null;

    const tick = () => {
      const now = new Date();
      const time = timeFormat.format(now);
      if (variant === "compact") {
        setText(`${BERLIN.city} · ${time}`);
        return;
      }
      const zone = zoneAbbreviation(now);
      setText(`${BERLIN.city} · ${time}${zone ? ` ${zone}` : ""}`);
    };

    // Align every tick to the wall-clock second boundary.
    const schedule = () => {
      timer = window.setTimeout(() => {
        tick();
        schedule();
      }, 1000 - (Date.now() % 1000));
    };

    tick();
    schedule();

    const onVisibility = () => {
      if (document.visibilityState !== "visible") return;
      if (timer !== null) window.clearTimeout(timer);
      tick();
      schedule();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (timer !== null) window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  const classes = `clock clock--${variant}${className ? ` ${className}` : ""}`;

  return (
    <span
      className={classes}
      data-clock={variant}
      role={ariaHidden ? undefined : "timer"}
      aria-hidden={ariaHidden || undefined}
      suppressHydrationWarning
    >
      {text}
    </span>
  );
}
