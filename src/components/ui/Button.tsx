import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "default";
  href?: string;
}

export function Button({
  children,
  variant = "default",
  className = "",
  href,
  ...props
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "neo-button-primary inline-flex items-center justify-center gap-2 px-6 py-3"
      : "neo-button inline-flex items-center justify-center gap-2 px-6 py-3";

  if (href) {
    return (
      <a
        href={href}
        className={`${styles} ${className}`}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={`${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}
