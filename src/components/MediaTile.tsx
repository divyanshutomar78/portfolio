import { useEffect, useRef, useState } from "react";
import type { MediaItem } from "../content/site";
import { useLightbox } from "./Lightbox";

type MediaTileProps = {
  item: MediaItem;
  id: string;
  contain?: boolean;
};

function SequenceFrames({
  frames,
  intervalMs = 1800,
  open,
}: {
  frames: string[];
  intervalMs?: number;
  open: boolean;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (frames.length < 2 || open) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % frames.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [frames.length, intervalMs, open]);

  return (
    <div className="media-sequence">
      {frames.map((src, frameIndex) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`media media-sequence-frame${frameIndex === index ? " is-active" : ""}`}
          loading={frameIndex === 0 ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}

function AutoVideo({
  src,
  poster,
  full,
}: {
  src: string;
  poster?: string;
  full?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => {
      video.muted = true;
      const play = video.play();
      if (play) {
        void play.catch(() => {
          /* wait for intersection / gesture */
        });
      }
    };

    tryPlay();
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("loadeddata", tryPlay);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(wrap);

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className={`media-video${full ? " full" : ""}`}>
      <video
        key={src}
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
      />
    </div>
  );
}

export function MediaTile({ item, id, contain }: MediaTileProps) {
  const { activeId, toggle } = useLightbox();
  const open = activeId === id;
  const sequenceContain = item.type === "sequence" && item.contain;
  const isDark =
    (item.type === "image" && item.dark) ||
    (item.type === "sequence" && item.dark);

  return (
    <div
      className={`media-wrap${isDark ? " dark" : ""}${contain || sequenceContain ? " contain" : ""}${item.type === "sequence" ? " sequence" : ""}`}
    >
      <div
        className={`media-inner${open ? " open" : ""}`}
        onClick={() => toggle(id)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggle(id);
          }
        }}
      >
        {item.type === "image" ? (
          <img src={item.src} alt="" className="media" loading="lazy" />
        ) : item.type === "sequence" ? (
          <SequenceFrames
            frames={item.frames}
            intervalMs={item.intervalMs}
            open={open}
          />
        ) : (
          <AutoVideo src={item.src} poster={item.poster} full={item.full} />
        )}
      </div>
    </div>
  );
}
