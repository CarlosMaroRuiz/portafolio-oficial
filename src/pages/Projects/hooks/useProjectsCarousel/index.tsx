import { useCallback, useEffect, useRef, useState } from "react";
import type { UseProjectsCarouselReturn } from "./type";

const AUTO_SCROLL_SPEED_PX_PER_SEC = 24;

export function useProjectsCarousel(
  totalItems: number
): UseProjectsCarouselReturn {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const directionRef = useRef<1 | -1>(1);
  const manualTimeoutRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(totalItems > 1);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);

    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    let closestIdx = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = track.scrollWidth - track.clientWidth;

      if (!pausedRef.current && maxScroll > 0) {
        carry += AUTO_SCROLL_SPEED_PX_PER_SEC * dt * directionRef.current;

        if (Math.abs(carry) >= 1) {
          const step = Math.trunc(carry);
          carry -= step;
          const next = track.scrollLeft + step;

          if (next >= maxScroll) {
            track.scrollLeft = maxScroll;
            directionRef.current = -1;
          } else if (next <= 0) {
            track.scrollLeft = 0;
            directionRef.current = 1;
          } else {
            track.scrollLeft = next;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const pauseTemporarily = useCallback(() => {
    pausedRef.current = true;
    if (manualTimeoutRef.current !== null) {
      window.clearTimeout(manualTimeoutRef.current);
    }
    manualTimeoutRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, 2000);
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = track.children[index] as HTMLElement | undefined;
      if (!target) return;

      pauseTemporarily();
      track.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });
    },
    [pauseTemporarily]
  );

  const handlePrev = useCallback(() => {
    scrollToIndex(Math.max(0, activeIndex - 1));
  }, [activeIndex, scrollToIndex]);

  const handleNext = useCallback(() => {
    scrollToIndex(Math.min(totalItems - 1, activeIndex + 1));
  }, [activeIndex, scrollToIndex, totalItems]);

  const pause = useCallback(() => {
    pausedRef.current = true;
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
  }, []);

  return {
    trackRef,
    activeIndex,
    canPrev,
    canNext,
    updateScrollState,
    scrollToIndex,
    handlePrev,
    handleNext,
    interactionHandlers: {
      onMouseEnter: pause,
      onMouseLeave: resume,
      onFocus: pause,
      onBlur: resume,
      onTouchStart: pause,
      onTouchEnd: resume,
    },
  };
}
