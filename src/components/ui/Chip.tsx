import { ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
  icon?: ReactNode;
}

export function Chip({ children, className = "", active, icon }: ChipProps) {
  return (
    <span
      data-active={active || undefined}
      className={`neo-chip inline-flex items-center gap-1.5 ${active ? "text-primary" : ""} ${className}`}
    >
      {icon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
