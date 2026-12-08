import { useCallback, useEffect, useRef, useState } from "react";
import type { UseMarqueeReturn } from "./type";

const AUTO_SPEED_PX_PER_SEC = 48;

export function useMarquee(): UseMarqueeReturn {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);
  const lastXRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const normalizeOffset = useCallback((value: number, halfWidth: number) => {
    if (halfWidth <= 0) return value;
    let next = value % halfWidth;
    if (next > 0) next -= halfWidth;
    return next;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;

      if (!draggingRef.current && !pausedRef.current) {
        offsetRef.current = normalizeOffset(
          offsetRef.current - AUTO_SPEED_PX_PER_SEC * dt,
          halfWidth
        );
      }

      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [normalizeOffset]);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current || !trackRef.current) return;
      const deltaX = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      const halfWidth = trackRef.current.scrollWidth / 2;
      offsetRef.current = normalizeOffset(
        offsetRef.current + deltaX,
        halfWidth
      );
    },
    [normalizeOffset]
  );

  const onPointerUp = useCallback(() => {
    draggingRef.current = false;
    setIsDragging(false);
  }, []);

  const onMouseEnter = useCallback(() => {
    pausedRef.current = true;
  }, []);

  const onMouseLeave = useCallback(() => {
    pausedRef.current = false;
  }, []);

  return {
    containerRef,
    trackRef,
    isDragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
      onMouseEnter,
      onMouseLeave,
    },
  };
}
