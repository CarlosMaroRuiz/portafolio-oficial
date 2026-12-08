import type { ProjectCardItem } from "../../type";

export type CarouselIndicatorsProps = {
  items: ProjectCardItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
};
