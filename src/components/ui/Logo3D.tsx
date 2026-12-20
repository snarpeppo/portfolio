"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";
import { logo3dFallbackSvgMarkup } from "./Logo3DFallback";

// Registro accent per theme: base cylinder = accent, rings = white.
const ACCENT_LIGHT = "#0B4FD6";
const ACCENT_DARK = "#7FA5FF";

function currentAccent() {
  if (typeof document === "undefined") return ACCENT_LIGHT;
  return document.documentElement.classList.contains("dark")
    ? ACCENT_DARK
    : ACCENT_LIGHT;
}

export function Logo3D({ size = 40 }: { size?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const setAccentRef = useRef<((color: string) => void) | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = size;
    const height = size;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      // WebGL context creation failed — mount the static SVG fallback
      // instead of crashing. Layout stays identical.
      const fallback = document.createElement("div");
      fallback.style.width = `${size}px`;
      fallback.style.height = `${size}px`;
      fallback.innerHTML = logo3dFallbackSvgMarkup(size);
      container.replaceChildren(fallback);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);

    const group = new THREE.Group();

    // Base cylinder — theme accent
    const baseGeometry = new THREE.CylinderGeometry(1.5, 1.5, 0.5, 32);
    const baseMaterial = new THREE.MeshPhongMaterial({
      color: currentAccent(),
      shininess: 100,
    });
    group.add(new THREE.Mesh(baseGeometry, baseMaterial));

    // Rings — white in both themes
    const ringGeometry = new THREE.TorusGeometry(1.2, 0.1, 16, 100);
    const ringMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff });
    for (const y of [0.3, -0.3]) {
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      group.add(ring);
    }

    const smallRingGeometry = new THREE.TorusGeometry(0.6, 0.1, 16, 100);
    const smallRingMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff });
    for (const y of [0.3, -0.3]) {
      const ring = new THREE.Mesh(smallRingGeometry, smallRingMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      group.add(ring);
    }

    scene.add(group);
    group.rotation.x = 1.5;

    scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const pointLight = new THREE.PointLight(0xffffff, 1.6);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    camera.position.z = 5;

    // Under prefers-reduced-motion the model still renders, just without
    // the rAF spin — a single static frame is drawn instead.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let running = false;

    function renderOnce() {
      renderer.render(scene, camera);
    }

    function animate() {
      animationId = requestAnimationFrame(animate);
      group.rotation.x += 0.01;
      group.rotation.y -= 0.01;
      renderer.render(scene, camera);
    }

    function start() {
      if (prefersReducedMotion) {
        renderOnce();
        return;
      }
      if (running) return;
      running = true;
      animationId = requestAnimationFrame(animate);
    }

    function stop() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(animationId);
    }

    function syncVisibility() {
      if (document.visibilityState === "visible") {
        start();
      } else {
        stop();
      }
    }

    // Pause the rAF loop when the logo is offscreen or the tab is hidden,
    // resume when it becomes visible again. Without IntersectionObserver,
    // fall back to a plain visibility-driven loop.
    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry.isIntersecting) {
            syncVisibility();
          } else {
            stop();
          }
        },
        { threshold: 0 }
      );
      observer.observe(container);
    } else {
      syncVisibility();
    }
    document.addEventListener("visibilitychange", syncVisibility);

    renderOnce();

    setAccentRef.current = (color: string) => {
      baseMaterial.color.set(color);
      if (!running) renderOnce();
    };

    return () => {
      setAccentRef.current = null;
      stop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      baseGeometry.dispose();
      ringGeometry.dispose();
      smallRingGeometry.dispose();
      baseMaterial.dispose();
      ringMaterial.dispose();
      smallRingMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [size]);

  // Theme changes recolor the base cylinder without rebuilding the scene.
  useEffect(() => {
    setAccentRef.current?.(theme === "dark" ? ACCENT_DARK : ACCENT_LIGHT);
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="logo-slot"
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
