"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

interface ProfileGalleryProps {
  images: { src: string; alt: string }[];
}

/*
 * A stack of physical prints. Every photo is a full framed print, offset
 * by depth (deeper prints sit slightly further down-right and rotated).
 * On change: the top print glides off to the left and fades, the rest of
 * the stack glides up one level, and the departed print glides back in
 * from the left into the bottom slot — an endless shuffle. All of it is
 * plain CSS transitions, so reduced motion collapses it to instant swaps.
 */
export function ProfileGallery({ images }: ProfileGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [outIndex, setOutIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const activeRef = useRef(0);
  const outTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const n = images.length;

  const changeTo = useCallback(
    (i: number) => {
      if (n <= 1 || i === activeRef.current) return;
      if (outTimer.current) clearTimeout(outTimer.current);
      setOutIndex(activeRef.current);
      activeRef.current = i;
      setActiveIndex(i);
      // Once the top print is fully off, send it back to the bottom slot.
      outTimer.current = setTimeout(() => setOutIndex(null), 600);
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
          // Cyclic depth from the top of the stack (0 = top print).
          const depth = ((i - activeIndex) % n + n) % n;
          const isTop = depth === 0;
          return (
            <div
              key={img.src}
              className="absolute inset-0 rounded-2xl bg-surface p-2 shadow-elevated-lg"
              style={{
                zIndex: isOut ? n + 1 : n - depth,
                transform: isOut
                  ? "translateX(-115%) rotate(-5deg)"
                  : `translate(${depth * 6}px, ${depth * 6}px) rotate(${depth * 2}deg)`,
                opacity: isOut ? 0 : 1,
                transition:
                  "transform 0.55s cubic-bezier(0.33, 1, 0.68, 1), opacity 0.4s ease",
              }}
              aria-hidden={!isTop && !isOut}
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
