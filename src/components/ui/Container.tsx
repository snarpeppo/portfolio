import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article" | "nav" | "figure";
  id?: string;
}

/** Content column: 1280px max with fluid Registro gutters. Rules stay full-bleed. */
export function Container({
  children,
  className = "",
  as: Tag = "div",
  id,
}: ContainerProps) {
  return (
    <Tag id={id} className={`container ${className}`.trim()}>
      {children}
    </Tag>
  );
}
