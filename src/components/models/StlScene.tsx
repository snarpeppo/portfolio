"use client";

import { useEffect, useRef, type ComponentRef } from "react";
import { useLoader, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import * as THREE from "three";

interface StlSceneProps {
  url: string;
  /** Registro accent passed down from the React tree (theme aware). */
  meshColor: string;
  onDimensions?: (dimensions: {
    width: number;
    depth: number;
    height: number;
  }) => void;
}

export function StlScene({ url, meshColor, onDimensions }: StlSceneProps) {
  const geometry = useLoader(STLLoader, url);
  const meshRef = useRef<THREE.Mesh>(null);
  const dimsReported = useRef(false);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();

  // Evaluated once per mount; these components only render client-side
  // (inside <Canvas>), so matchMedia is always available here.
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

  useEffect(() => {
    if (!geometry || dimsReported.current) return;
    dimsReported.current = true;

    // STL files from CAD (Z-up) need rotation for Three.js (Y-up)
    geometry.rotateX(-Math.PI / 2);

    geometry.computeBoundingBox();
    const bb = geometry.boundingBox;
    let maxDim = 1;
    if (bb) {
      const size = new THREE.Vector3().copy(bb.max).sub(bb.min);
      maxDim = Math.max(size.x, size.y, size.z);

      if (onDimensions) {
        // After rotateX(-π/2), the vertical height is the original z
        // extent and the depth is the original y.
        onDimensions({
          width: Math.round(size.x * 10) / 10,
          depth: Math.round(size.z * 10) / 10,
          height: Math.round(size.y * 10) / 10,
        });
      }
    }

    geometry.center();

    // Dynamically position camera based on model size
    const dist = Math.max(maxDim * 1.8, 3);
    (camera as THREE.PerspectiveCamera).position.set(
      dist * 0.6,
      dist * 0.3,
      dist
    );
    camera.lookAt(0, 0, 0);
    (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
  }, [geometry, onDimensions, camera]);

  return (
    <>
      <mesh ref={meshRef} geometry={geometry} scale={[1, 1, 1]}>
        <meshStandardMaterial
          color={meshColor}
          metalness={0.3}
          roughness={0.6}
          flatShading={false}
        />
      </mesh>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} />
      <OrbitControls
        ref={controlsRef}
        autoRotate={!prefersReducedMotion}
        autoRotateSpeed={4}
        // One-finger drag on touch devices would hijack page scroll:
        // keep rotate desktop-only; autoRotate still shows the model.
        enableRotate={!isCoarsePointer}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}
