import { useEffect, useRef, useState } from "react";
import type { UseVideoInViewReturn } from "./type";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const PRELOAD_MARGIN = "200px 0px";

/**
 * El video solo se descarga y reproduce cuando entra en pantalla, y se pausa al
 * salir. Sin IntersectionObserver o con `prefers-reduced-motion` nunca se
 * descarga: queda el poster estático.
 */
function canAnimate(): boolean {
  if (typeof window === "undefined") return false;
  if (typeof IntersectionObserver === "undefined") return false;
  return !window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function useVideoInView(): UseVideoInViewReturn {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [animationEnabled] = useState(canAnimate);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !animationEnabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setShouldLoad(true);
      },
      { rootMargin: PRELOAD_MARGIN }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [animationEnabled]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !shouldLoad) return;

    if (!isVisible) {
      element.pause();
      return;
    }

    const playback = element.play();
    if (playback) void playback.catch(() => {});
  }, [shouldLoad, isVisible]);

  return { videoRef, shouldLoad };
}
