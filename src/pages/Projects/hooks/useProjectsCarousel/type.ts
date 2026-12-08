import type { RefObject } from "react";

export type CarouselInteractionHandlers = {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocus: () => void;
  onBlur: () => void;
  onTouchStart: () => void;
  onTouchEnd: () => void;
};

export type UseProjectsCarouselReturn = {
  trackRef: RefObject<HTMLDivElement | null>;
  activeIndex: number;
  canPrev: boolean;
  canNext: boolean;
  updateScrollState: () => void;
  scrollToIndex: (index: number) => void;
  handlePrev: () => void;
  handleNext: () => void;
  interactionHandlers: CarouselInteractionHandlers;
};
