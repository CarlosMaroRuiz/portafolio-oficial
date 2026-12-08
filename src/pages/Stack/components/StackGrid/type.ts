export interface StackCategory {
  title: string;
  items: string[];
}

export interface StackGridProps {
  categories?: StackCategory[];
  className?: string;
}