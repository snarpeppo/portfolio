// Static SVG stand-in for the 3D logo: same 64px footprint, Italian Blue tones.
// Used as the next/dynamic loading placeholder in Nav.tsx and as the WebGL
// failure fallback inside Logo3D.tsx, so the layout never shifts.
export function logo3dFallbackSvgMarkup(size: number): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#005da8"/><ellipse cx="32" cy="27" rx="19" ry="6" fill="none" stroke="#ffffff" stroke-width="2.5"/><ellipse cx="32" cy="39" rx="19" ry="6" fill="none" stroke="#ffffff" stroke-width="2.5"/></svg>`;
}

export function Logo3DFallback({ size = 64 }: { size?: number }) {
  return (
    <div
      className="shrink-0"
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: logo3dFallbackSvgMarkup(size) }}
    />
  );
}
