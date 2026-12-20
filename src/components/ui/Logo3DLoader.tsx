"use client";

import dynamic from "next/dynamic";
import { Logo3DFallback } from "./Logo3DFallback";

// three.js is heavy and WebGL-only: load it lazily on the client, with a
// same-size SVG placeholder while the chunk arrives (no layout shift).
const Logo3DHeader = dynamic(
  () => import("./Logo3D").then((mod) => mod.Logo3D),
  { ssr: false, loading: () => <Logo3DFallback size={40} /> }
);

export function Logo3DLoader({
  size = 40,
  className = "",
}: {
  size?: 40;
  className?: string;
}) {
  return (
    <span
      className={`logo-slot ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Logo3DHeader size={size} />
    </span>
  );
}
