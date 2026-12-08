import { useMemo } from "react";
import { MEDIA_CONTENT_CLASSES } from "../../constants";
import { useVideoInView } from "../../hooks/useVideoInView";
import type { ProjectVideoItem } from "../../type";
import type { ProjectVideoProps } from "./type";

function pickSource(video: ProjectVideoItem): string {
  if (typeof document === "undefined") return video.mp4;
  return document.createElement("video").canPlayType("video/webm")
    ? video.webm
    : video.mp4;
}

export default function ProjectVideo({ video, label }: ProjectVideoProps) {
  const { videoRef, shouldLoad } = useVideoInView();
  const src = useMemo(() => pickSource(video), [video]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={video.poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className={MEDIA_CONTENT_CLASSES}
    />
  );
}
