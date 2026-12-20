"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { StlScene } from "./StlScene";

interface StlCanvasProps {
  url: string;
  /** Registro accent for the model material (light/dark aware). */
  meshColor: string;
  onDimensions: (dimensions: {
    width: number;
    depth: number;
    height: number;
  }) => void;
}

/**
 * Heavy chunk: R3F + three.js + STL loader. Loaded on demand by
 * StlCardViewer via next/dynamic (ssr: false) once the stage nears the
 * viewport, so /models ships without the renderer in its initial JS.
 */
export function StlCanvas({ url, meshColor, onDimensions }: StlCanvasProps) {
  return (
    <div className="job-canvas">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "low-power" }}
        camera={{ position: [3, 2, 5], fov: 30 }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <StlScene
            url={url}
            meshColor={meshColor}
            onDimensions={onDimensions}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
