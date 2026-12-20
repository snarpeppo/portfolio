import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";

type ButtonVariant = "accent" | "outline";
type ButtonSize = "md" | "sm";

interface ButtonProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  [dataAttr: `data-${string}`]: string | number | boolean | undefined;
}

/**
 * Registro pill control. Internal paths render via next/link; http(s)/mailto
 * render as anchors (external links open in a new tab, safely); everything
 * else is a native button. Extra props (style, data-*, aria-*, onClick) are
 * forwarded to whichever element is rendered.
 */
export function Button({
  children,
  variant = "outline",
  size = "md",
  className = "",
  href,
  type = "button",
  disabled,
  ...props
}: ButtonProps) {
  const classes = [
    "pill",
    variant === "accent" ? "pill--accent" : "pill--outline",
    size === "sm" ? "pill--sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    if (/^https?:\/\//i.test(href)) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </a>
      );
    }
    if (href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a href={href} className={classes} {...props}>
          {children}
        </a>
      );
    }
    if (href.startsWith("#")) {
      return (
        <a href={href} className={classes} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
