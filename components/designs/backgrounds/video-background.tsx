import { BackgroundShell, type BackgroundProps } from "./background-shell";

type VideoBackgroundProps = BackgroundProps & {
  src?: string;
  poster?: string;
  objectPosition?: string;
  overlayOpacity?: number;
  playbackRate?: number;
};

export const VideoBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
  src = "/video/ambient-video.mp4",
  poster,
  objectPosition = "center",
  overlayOpacity = 0.25,
}: Omit<VideoBackgroundProps, "playbackRate">) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950"
      childrenLayer={
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* 背景動画 */}
          <video
            src={src}
            poster={poster}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              objectPosition,
            }}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />

          {/* 明るさの調整 */}
          <div
            className="absolute inset-0 bg-black"
            style={{
              opacity: overlayOpacity,
            }}
          />

          {/* 下部のグラデーション */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      }
    >
      {children}
    </BackgroundShell>
  );
};
