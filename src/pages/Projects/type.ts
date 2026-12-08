export type ProjectTheme = "sage" | "dark" | "lavender";

export type ProjectVideoItem = {
  webm: string;
  mp4: string;
  poster: string;
};

export type ProjectCardItem = {
  number: string;
  caseLabel: string;
  status: string;
  title: string;
  description: string;
  footerLabel: string;
  href?: string;
  image?: string;
  video?: ProjectVideoItem;
  imageAlt?: string;
  theme: ProjectTheme;
};
