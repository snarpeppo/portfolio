import type { ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  className?: string;
  /** Optional 14px monochrome icon (rendered aria-hidden). */
  icon?: ReactNode;
  /** Render as a list item inside `.tokens` lists. */
  as?: "span" | "li";
}

/** Registro skill token: hairline border, 2px radius, mono 12px uppercase. */
export function Chip({
  children,
  className = "",
  icon,
  as: Tag = "span",
}: ChipProps) {
  return (
    <Tag className={`token ${className}`.trim()}>
      {icon ? (
        <span className="token-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </Tag>
  );
}
