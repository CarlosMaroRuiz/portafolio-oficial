import type { RefObject } from "react";

export type UseVideoInViewReturn = {
  videoRef: RefObject<HTMLVideoElement | null>;
  shouldLoad: boolean;
};
