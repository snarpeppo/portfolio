"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { ProfileImage } from "@/lib/content";
import { cssVars, pad2 } from "@/lib/format";

type Direction = "next" | "prev";

const AUTOPLAY_MS = 5500;

/**
 * Registro specimen rack: a 1px-ruled 4:5 portrait cell with caption row,
 * square 44px controls and 64px thumbs. Auto-advances every 5.5s with a
 * pause/play control; pauses while the image is hovered, keyboard focus is
 * inside the rack (except the pause/play toggle), off-screen, or the tab is
 * hidden; never autoplays under prefers-reduced-motion. The caption live
 * region is off while autoplay is running and polite for manual navigation.
 * Direction-aware slide; keyboard Left/Right; aria-live caption + counter.
 * The initial photo only plays the load curtain/settle — slide-in is gated
 * behind data-rack-ready so the first paint never slides.
 */
export function SpecimenRack({ images }: { images: ProfileImage[] }) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [dir, setDir] = useState<Direction>("next");
  const [ready, setReady] = useState(false);
  const [ticking, setTicking] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  const indexRef = useRef(0);
  const rackRef = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<number | null>(null);
  const tickTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (leaveTimer.current !== null) window.clearTimeout(leaveTimer.current);
      if (tickTimer.current !== null) window.clearTimeout(tickTimer.current);
    },
    []
  );

  // Reduced motion disables autoplay by default; offscreen / hidden tabs pause it.
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      if (motionQuery.matches) setPlaying(false);
    };
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);

    const syncVisibility = () =>
      setPageVisible(document.visibilityState === "visible");
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);

    let observer: IntersectionObserver | null = null;
    const rack = rackRef.current;
    if (rack && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.2 }
      );
      observer.observe(rack);
    }

    return () => {
      motionQuery.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      observer?.disconnect();
    };
  }, []);

  const show = useCallback(
    (next: number) => {
      if (count <= 1) return;
      const target = ((next % count) + count) % count;
      const current = indexRef.current;
      if (target === current) return;

      const direction: Direction =
        target === current + 1 || (current === count - 1 && target === 0)
          ? "next"
          : "prev";

      // Write the direction before swapping the active class (rapid-click safe).
      setDir(direction);
      setPrevIndex(current);
      setReady(true);
      indexRef.current = target;
      setIndex(target);
      setTicking(true);

      if (leaveTimer.current !== null) window.clearTimeout(leaveTimer.current);
      leaveTimer.current = window.setTimeout(() => {
        setPrevIndex(null);
        leaveTimer.current = null;
      }, 190);

      if (tickTimer.current !== null) window.clearTimeout(tickTimer.current);
      tickTimer.current = window.setTimeout(() => {
        setTicking(false);
        tickTimer.current = null;
      }, 210);
    },
    [count]
  );

  const autoplayActive =
    count > 1 && playing && !hovered && !focused && inView && pageVisible;

  // Any index change (manual or automatic) resets the timer.
  useEffect(() => {
    if (!autoplayActive) return;
    const timer = window.setTimeout(() => {
      show(indexRef.current + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoplayActive, index, show]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(indexRef.current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(indexRef.current + 1);
    }
  };

  const isSingle = count === 1;
  if (count === 0) return null;
  const active = images[index];

  return (
    <div
      ref={rackRef}
      className="rack"
      data-rack=""
      role="group"
      aria-label="Photo specimen rack"
      onKeyDown={isSingle ? undefined : onKeyDown}
      onFocus={(event) => {
        const target = event.target as HTMLElement;
        // Keyboard focus pauses autoplay — except on the pause/play toggle itself.
        setFocused(!target.closest("[data-rack-toggle]"));
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <div
        className="rack-frame"
        data-dir={dir}
        data-rack-ready={ready ? "" : undefined}
        data-load="curtain"
        style={cssVars({ "--d": 80 })}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {images.map((img, i) => {
          const isActive = i === index;
          const isLeaving = i === prevIndex;
          const classes = [
            "rack-img",
            isActive ? "is-active" : "",
            isLeaving ? "is-leaving" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 980px) 520px, 480px"
              className={classes}
              data-slide=""
              data-load={i === 0 ? "settle" : undefined}
              style={i === 0 ? cssVars({ "--d": 80 }) : undefined}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              decoding="async"
              aria-hidden={isActive ? undefined : true}
            />
          );
        })}
      </div>

      <div
        className="rack-bar"
        data-load="rise"
        style={cssVars({ "--d": 400 })}
      >
        <p
          className={`rack-status${ticking ? " is-ticking" : ""}`}
          aria-live={
            isSingle ? undefined : autoplayActive ? "off" : "polite"
          }
          aria-atomic={isSingle ? undefined : true}
        >
          <span className="rack-caption">{active.caption}</span>
          {isSingle ? null : (
            <span className="rack-counter">
              {pad2(index + 1)} / {pad2(count)}
            </span>
          )}
        </p>
        {isSingle ? null : (
          <div className="rack-controls">
            <button
              type="button"
              className="icon-btn"
              data-rack-toggle=""
              aria-label={
                playing
                  ? "Pause automatic slideshow"
                  : "Play automatic slideshow"
              }
              title={
                playing
                  ? "Pause automatic slideshow"
                  : "Play automatic slideshow"
              }
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? (
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M7.5 5.5v9M12.5 5.5v9" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M8 5.5 14 10l-6 4.5v-9Z" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="icon-btn"
              data-rack-prev=""
              aria-label="Previous photo"
              onClick={() => show(indexRef.current - 1)}
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12.5 4 6.5 10l6 6" />
              </svg>
            </button>
            <button
              type="button"
              className="icon-btn"
              data-rack-next=""
              aria-label="Next photo"
              onClick={() => show(indexRef.current + 1)}
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="m7.5 4 6 6-6 6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {isSingle ? null : (
        <div className="rack-thumbs">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className="thumb"
              data-thumb=""
              aria-pressed={i === index}
              aria-label={`Show photo ${i + 1}: ${img.alt}`}
              onClick={() => show(i)}
              data-load="rise"
              style={cssVars({ "--d": 460 + i * 50 })}
            >
              <Image
                src={img.src}
                alt=""
                width={64}
                height={64}
                sizes="64px"
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
