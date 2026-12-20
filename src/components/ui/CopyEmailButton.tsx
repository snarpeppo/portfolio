"use client";

import { useEffect, useRef, useState } from "react";

type CopyState = "idle" | "copied" | "error";

const IDLE_LABEL = "Copy email address to clipboard";

export function CopyEmailButton({
  email,
  className = "",
}: {
  email: string;
  className?: string;
}) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  const feedback = (ok: boolean) => {
    setState(ok ? "copied" : "error");
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setState("idle");
      timerRef.current = null;
    }, 2000);
  };

  const legacyCopy = () => {
    const area = document.createElement("textarea");
    area.value = email;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  };

  const handleCopy = async () => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        feedback(true);
        return;
      } catch {
        // Permission denied or insecure context — try the legacy path.
      }
    }
    feedback(legacyCopy());
  };

  const label =
    state === "copied" ? "Copied" : state === "error" ? "Copy failed" : "Copy";
  const ariaLabel =
    state === "copied"
      ? "Copied"
      : state === "error"
        ? "Copy failed"
        : IDLE_LABEL;

  return (
    <button
      type="button"
      className={`pill pill--outline copy-pill ${className}`.trim()}
      data-copy-email=""
      data-state={state === "idle" ? undefined : state}
      aria-label={ariaLabel}
      onClick={handleCopy}
    >
      <span data-copy-label aria-live="polite">
        {label}
      </span>
    </button>
  );
}
