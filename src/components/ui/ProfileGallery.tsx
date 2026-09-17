"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface ProfileGalleryProps {
  images: { src: string; alt: string }[];
  name: string;
}

export function ProfileGallery({ images, name }: ProfileGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  // The photo that was on top and is currently sliding off the stack.
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const activeRef = useRef(activeIndex);

  const changeTo = (i: number) => {
    if (i === activeRef.current) return;
    setLeavingIndex(activeRef.current);
    activeRef.current = i;
    setActiveIndex(i);
  };

  useEffect(() => {
    if (images.length <= 1 || paused) return;
    // Respect prefers-reduced-motion: no auto-advance carousel.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      changeTo((activeRef.current + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length, paused]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Ghost layers — the edges of the prints underneath the stack */}
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-0 translate-x-3 translate-y-3 rotate-[4deg] rounded-2xl bg-surface shadow-elevated-sm"
        />
        <div
          aria-hidden
          className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-2 rounded-2xl bg-surface shadow-elevated-sm"
        />
        {/* Each photo is a full print (white border + photo + shadow).
            On change, the top print slides off the stack, revealing the
            next framed print beneath it. */}
        <div className="relative aspect-square w-56 md:w-72 lg:w-80">
          {images.map((img, i) => {
            const isLeaving = i === leavingIndex;
            const isActive = i === activeIndex;
            return (
              <div
                key={img.src}
                className={`absolute inset-0 rounded-2xl bg-surface p-2 shadow-elevated-lg ${
                  isLeaving ? "animate-slide-out-left z-10" : ""
                }`}
                style={{ opacity: isActive || isLeaving ? 1 : 0 }}
                onAnimationEnd={
                  isLeaving ? () => setLeavingIndex(null) : undefined
                }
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
      {images.length > 1 && (
        <div
          role="group"
          aria-label={`${name} — profile photos`}
          className="relative mt-3 flex justify-center gap-2"
        >
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => changeTo(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === activeIndex}
              className={`size-3 rounded-full transition-shadow duration-300 ${
                i === activeIndex
                  ? "bg-primary shadow-pressed-sm"
                  : "bg-surface-container shadow-elevated-sm"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
