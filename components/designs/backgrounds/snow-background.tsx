"use client";

import { type ReactNode } from "react";

/**
 * 雪の背景
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BackgroundProps = {
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  emptyClassName?: string;
};

const snowBackgroundThemes = {
  morning: {
    borderClassName: "border-orange-100",
    backgroundClassName: "bg-gradient-to-b from-orange-100 via-sky-200 to-slate-100",
    overlayClassName:
      "bg-[radial-gradient(ellipse_at_top_left,rgba(255,237,213,0.65),transparent_65%)]",
  },
  day: {
    borderClassName: "border-sky-100",
    backgroundClassName: "bg-gradient-to-b from-sky-300 via-slate-300 to-slate-100",
    overlayClassName: "bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.35),transparent_65%)]",
  },
  evening: {
    borderClassName: "border-amber-200",
    backgroundClassName: "bg-gradient-to-b from-orange-200 via-rose-200 to-slate-300",
    overlayClassName:
      "bg-[radial-gradient(ellipse_at_top_left,rgba(255,237,213,0.6),transparent_65%)]",
  },
  night: {
    borderClassName: "border-slate-700",
    backgroundClassName: "bg-gradient-to-b from-slate-950 via-slate-800 to-slate-600",
    overlayClassName: "bg-[radial-gradient(ellipse_at_top,rgba(148,163,184,0.18),transparent_65%)]",
  },
} as const;

type SnowBackgroundProps = BackgroundProps & {
  timeOfDay?: keyof typeof snowBackgroundThemes;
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

const snowflakes = Array.from({ length: 50 }, (_, i) => ({
  left: `${((i * 137 + 23) % 1000) / 10}%`,
  size: 3 + (i % 7) * 1.5,
  delay: `-${(i * 1.37) % 15}s`,
  duration: `${7 + (i % 9) * 1.2}s`,
  opacity: 0.4 + (i % 6) * 0.1,
  blur: i % 5 === 0 ? 1.5 : 0,
  crystal: i % 6 === 0,
}));

const SnowCrystal = () => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="h-full w-full text-white"
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 16 16)`}>
          <path d="M16 16V2" />
          <path d="M11 5L16 10L21 5" />
          <path d="M12 11L16 14L20 11" />
        </g>
      ))}
    </svg>
  );
};

const SnowBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
  timeOfDay = "day",
}: SnowBackgroundProps) => {
  const theme = snowBackgroundThemes[timeOfDay];
  return (
    <>
      <style>{`
        @keyframes snow-background-fall {
          from {
            top: -20%;
          }

          to {
            top: 110%;
          }
        }

        @keyframes snow-background-sway {
          0%, 100% {
            transform: translateX(-12px) rotate(0deg);
          }

          50% {
            transform: translateX(12px) rotate(90deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .snow-background-flake,
          .snow-background-flake-inner {
            animation-play-state: paused !important;
          }
        }
      `}</style>

      <BackgroundShell
        className={className}
        contentClassName={contentClassName}
        backgroundClassName={`relative overflow-hidden rounded-2xl border ${theme.borderClassName} ${theme.backgroundClassName}`}
        childrenLayer={
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* 空の淡い光 */}
            <div className={`absolute inset-0 ${theme.overlayClassName}`} />

            {/* 雪 */}
            {snowflakes.map((flake, index) => (
              <div
                key={index}
                className="snow-background-flake absolute"
                style={{
                  left: flake.left,
                  top: "-20%",
                  width: flake.crystal ? flake.size * 2 : flake.size,
                  height: flake.crystal ? flake.size * 2 : flake.size,
                  opacity: flake.opacity,
                  filter: `blur(${flake.blur}px)`,
                  animationName: "snow-background-fall",
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                }}
              >
                <div
                  className="snow-background-flake-inner h-full w-full"
                  style={{
                    animation: `snow-background-sway ${3 + (index % 5)}s ease-in-out infinite`,
                    animationDelay: flake.delay,
                  }}
                >
                  {flake.crystal ? (
                    <SnowCrystal />
                  ) : (
                    <div className="h-full w-full rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.5)]" />
                  )}
                </div>
              </div>
            ))}

            {/* 雪による淡い霞 */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/15 to-transparent" />
          </div>
        }
      >
        {children}
      </BackgroundShell>
    </>
  );
};

export { SnowBackground };
export { SnowBackground as Example };
