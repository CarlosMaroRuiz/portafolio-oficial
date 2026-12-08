import type { PointerEventHandler, RefObject } from "react";

export type UseMarqueeHandlers = {
  onPointerDown: PointerEventHandler<HTMLDivElement>;
  onPointerMove: PointerEventHandler<HTMLDivElement>;
  onPointerUp: () => void;
  onPointerCancel: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};

export type UseMarqueeReturn = {
  containerRef: RefObject<HTMLDivElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  isDragging: boolean;
  handlers: UseMarqueeHandlers;
};
