import { ReactNode } from "react";
import { Container } from "./Container";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
}

export function Section({
  children,
  className = "",
  id,
  title,
  subtitle,
}: SectionProps) {
  return (
    <Container id={id} as="section" className={`py-16 md:py-24 ${className}`}>
      {title && (
        <div className="mb-8 border-b border-outline-variant/60 pb-6 md:mb-12">
          <h2 className="text-headline text-heading">{title}</h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-body-lg text-on-surface-variant">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </Container>
  );
}
