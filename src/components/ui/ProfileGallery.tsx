"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

interface ProfileGalleryProps {
  images: { src: string; alt: string }[];
}

/*
 * A stack of physical prints. Every photo is a full framed print, offset
 * by depth (deeper prints sit slightly further down-right and rotated).
 * On change: the top print glides off to the left and fades (it does NOT
 * come back from the left), the rest of the stack glides up one level,
 * and the departed print re-enters by growing up from beneath the stack
 * into the bottom slot — an endless shuffle. Phase 1 is pure CSS
 * transitions; phase 2 uses a keyframe animation whose end values match
 * the static bottom-slot transform (no jump on class removal). Reduced
 * motion collapses both to instant swaps.
 */
export function ProfileGallery({ images }: ProfileGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [outIndex, setOutIndex] = useState<number | null>(null);
  const [returningIndex, setReturningIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const activeRef = useRef(0);
  const outTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const n = images.length;

  const changeTo = useCallback(
    (i: number) => {
      if (n <= 1 || i === activeRef.current) return;
      if (outTimer.current) clearTimeout(outTimer.current);
      setReturningIndex(null);
      setOutIndex(activeRef.current);
      activeRef.current = i;
      setActiveIndex(i);
      // Once the top print is fully off, let it grow back from the bottom.
      outTimer.current = setTimeout(() => {
        setOutIndex(null);
        setReturningIndex((activeRef.current - 1 + n) % n);
      }, 600);
    },
    [n]
  );

  useEffect(
    () => () => {
      if (outTimer.current) clearTimeout(outTimer.current);
    },
    []
  );

  useEffect(() => {
    if (n <= 1 || paused) return;
    // Respect prefers-reduced-motion: no auto-advance carousel.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      changeTo((activeRef.current + 1) % n);
    }, 4000);

    return () => clearInterval(interval);
  }, [n, paused, changeTo]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-square w-56 md:w-72 lg:w-80">
        {images.map((img, i) => {
          const isOut = i === outIndex;
          const isReturning = i === returningIndex;
          // Cyclic depth from the top of the stack (0 = top print).
          const depth = ((i - activeIndex) % n + n) % n;
          const isTop = depth === 0 && !isOut && !isReturning;
          const depthTransform = `translate(${depth * 6}px, ${depth * 6}px) rotate(${depth * 2}deg)`;
          return (
            <div
              key={img.src}
              className={`absolute inset-0 rounded-2xl bg-surface p-2 shadow-elevated-lg ${
                isReturning ? "animate-return-from-bottom" : ""
              }`}
              style={{
                zIndex: isOut ? n + 1 : n - depth,
                transform: isOut ? "translateX(-115%) rotate(-5deg)" : depthTransform,
                opacity: isOut ? 0 : 1,
                transition: isReturning
                  ? "none"
                  : "transform 0.55s cubic-bezier(0.33, 1, 0.68, 1), opacity 0.4s ease",
              }}
              onAnimationEnd={isReturning ? () => setReturningIndex(null) : undefined}
              aria-hidden={!isTop}
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-surface-container">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 224px, (max-width: 1024px) 288px, 320px"
                  priority={i === 0}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
