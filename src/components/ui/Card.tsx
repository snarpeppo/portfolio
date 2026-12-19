import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** "card" is the flat white paper surface; "panel" is the tonal grouping surface. */
  tone?: "card" | "panel";
  padded?: boolean;
}

export function Card({
  children,
  className = "",
  tone = "card",
  padded = true,
}: CardProps) {
  const toneStyles = tone === "panel" ? "bg-surface-container-low" : "bg-card";
  const paddingStyles = padded ? "p-6" : "";

  return (
    <div className={`neo-card ${toneStyles} ${paddingStyles} ${className}`}>
      {children}
    </div>
  );
}
