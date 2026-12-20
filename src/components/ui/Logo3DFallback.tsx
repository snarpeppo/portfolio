// Static SVG stand-in for the 3D logo: identical footprint, Registro tokens.
// Used as the next/dynamic loading placeholder (Logo3DLoader) and as the
// WebGL failure fallback inside Logo3D, so the layout never shifts.
// Colours resolve from CSS variables, so light/dark stay in sync.
export function logo3dFallbackSvgMarkup(size: number): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="var(--accent, #0B4FD6)"/><ellipse cx="32" cy="27" rx="19" ry="6" fill="none" stroke="#FFFFFF" stroke-width="2.5"/><ellipse cx="32" cy="39" rx="19" ry="6" fill="none" stroke="#FFFFFF" stroke-width="2.5"/></svg>`;
}

export function Logo3DFallback({ size = 40 }: { size?: number }) {
  return (
    <div
      className="logo-slot"
      style={{ width: size, height: size }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: logo3dFallbackSvgMarkup(size) }}
    />
  );
}
