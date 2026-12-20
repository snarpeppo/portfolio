"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { StlPlaceholder } from "./StlPlaceholder";
import { StlErrorBoundary } from "./StlErrorBoundary";
import type { StlDrawingKind } from "./StlDrawing";
import { useTheme } from "@/components/ui/ThemeProvider";

// Heavy renderer chunk (three.js + R3F) arrives only when the viewer is near
// the viewport; SSR is skipped and a static drawing stands in meanwhile.
const StlCanvas = dynamic(
  () => import("./StlCanvas").then((mod) => mod.StlCanvas),
  { ssr: false, loading: () => null }
);

const MESH_COLOR_LIGHT = "#0B4FD6";
const MESH_COLOR_DARK = "#7FA5FF";

interface StlCardViewerProps {
  stlUrl?: string;
  /** Model title from content data, used for the stage aria-label. */
  title?: string;
  /** Catalogue tag shown top-left: "CAT. 01" */
  catalog?: string;
  /** Technical drawing shown before/without the live canvas. */
  drawing?: StlDrawingKind;
}

export function StlCardViewer({
  stlUrl,
  title,
  catalog = "CAT.",
  drawing = "dispenser",
}: StlCardViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [dimensions, setDimensions] = useState<{
    width: number;
    depth: number;
    height: number;
  } | null>(null);
  const [hasError, setHasError] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !stlUrl) return;
    // Without IntersectionObserver the static drawing stays as the fallback.
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [stlUrl]);

  const handleDimensions = useCallback(
    (dims: { width: number; depth: number; height: number }) => {
      setDimensions(dims);
    },
    []
  );

  const handleError = useCallback(() => {
    setHasError(true);
  }, []);

  const ariaLabel = title ? `3D preview of ${title}` : "3D preview";
  const showCanvas = inView && !hasError && Boolean(stlUrl);
  const meshColor = theme === "dark" ? MESH_COLOR_DARK : MESH_COLOR_LIGHT;

  return (
    <div className="job-media">
      <div
        ref={containerRef}
        className="job-viewer"
        data-reveal="media"
        role="img"
        aria-label={ariaLabel}
      >
        {showCanvas ? (
          <StlErrorBoundary
            onError={handleError}
            fallback={
              <StlPlaceholder
                drawing={drawing}
                message="3D preview unavailable"
              />
            }
          >
            <StlCanvas
              url={stlUrl as string}
              meshColor={meshColor}
              onDimensions={handleDimensions}
            />
          </StlErrorBoundary>
        ) : (
          <StlPlaceholder
            drawing={drawing}
            message={
              hasError || !stlUrl
                ? !stlUrl
                  ? "STL file unavailable"
                  : "3D preview unavailable"
                : undefined
            }
          />
        )}

        {showCanvas && !dimensions ? <StlPlaceholder drawing={drawing} /> : null}

        <span className="viewer-tag viewer-tag--tl" aria-hidden="true">
          {catalog}
        </span>
        <span className="viewer-tag viewer-tag--br" aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M13.2 8a5.2 5.2 0 1 1-1.6-3.75" />
            <path d="M13.4 2.7v2.9h-2.9" />
          </svg>
          Drag to rotate
        </span>
      </div>

      {/* min-height reserves the row so the dimensions appearing after load
          never shifts the job sheet layout. */}
      <p className="job-dims" aria-hidden={dimensions ? undefined : true}>
        {dimensions
          ? `${dimensions.width} × ${dimensions.depth} × ${dimensions.height} mm`
          : "\u00A0"}
      </p>
    </div>
  );
}
