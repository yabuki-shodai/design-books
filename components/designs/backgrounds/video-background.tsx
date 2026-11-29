"use client";

import { type ReactNode } from "react";

/**
 * 動画背景
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type BackgroundProps = {
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  emptyClassName?: string;
};

type VideoBackgroundProps = BackgroundProps & {
  src?: string;
  poster?: string;
  objectPosition?: string;
  overlayOpacity?: number;
  playbackRate?: number;
};

type BackgroundShellProps = BackgroundProps & {
  backgroundClassName: string;
  childrenLayer?: ReactNode;
};

const BackgroundShell = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
  emptyClassName = "h-120",
  backgroundClassName,
  childrenLayer,
}: BackgroundShellProps) => {
  return (
    <div className={`${backgroundClassName} ${className}`}>
      {childrenLayer}
      {children ? (
        <div className={`relative z-10 ${contentClassName}`}>{children}</div>
      ) : (
        <div className={emptyClassName} />
      )}
    </div>
  );
};

const VideoBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
  src = "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/video/ambient-video.mp4",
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

export { VideoBackground };
export { VideoBackground as Example };
