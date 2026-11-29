"use client";

import { type ReactNode } from "react";

/**
 * 雨の背景
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BackgroundProps = {
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  emptyClassName?: string;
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

const rainLines = Array.from({ length: 80 }, (_, i) => ({
  left: `${((i * 137 + 23) % 1100) / 10}%`,
  delay: `-${((i * 73) % 200) / 100}s`,
  duration: `${0.6 + (i % 10) * 0.12}s`,
  opacity: 0.12 + (i % 6) * 0.08,
  height: 18 + (i % 8) * 9,
  width: i % 5 === 0 ? 1.5 : 1,
  blur: i % 5 === 0 ? 0.6 : 0,
}));

const RainBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <>
      <style>{`
        @keyframes rain-background-fall {
          0% {
            top: -30%;
            transform: translateX(30px) rotate(12deg);
          }

          100% {
            top: 120%;
            transform: translateX(-30px) rotate(12deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .rain-background-line {
            animation-play-state: paused !important;
          }
        }
      `}</style>

      <BackgroundShell
        className={className}
        contentClassName={contentClassName}
        backgroundClassName="relative overflow-hidden rounded-2xl border border-slate-700 bg-[linear-gradient(180deg,#0f172a_0%,#1e293b_60%,#334155_100%)]"
        childrenLayer={
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* 曇り空の淡い光 */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(148,163,184,0.2),transparent_70%)]" />

            {/* 雨粒 */}
            {rainLines.map((line, index) => (
              <span
                key={index}
                className="rain-background-line absolute block"
                style={{
                  left: line.left,
                  top: "-30%",
                  width: line.width,
                  height: line.height,
                  opacity: line.opacity,
                  filter: `blur(${line.blur}px)`,
                  background: `
                    linear-gradient(
                      to bottom,
                      transparent,
                      rgba(186,230,253,0.45) 45%,
                      rgba(224,242,254,0.9) 90%,
                      transparent
                    )
                  `,
                  animationName: "rain-background-fall",
                  animationDuration: line.duration,
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationDelay: line.delay,
                }}
              />
            ))}

            {/* 雨による淡い霞 */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(148,163,184,0.12),transparent_65%)]" />

            {/* 下部の暗いグラデーション */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/50 to-transparent" />
          </div>
        }
      >
        {children}
      </BackgroundShell>
    </>
  );
};

export { RainBackground };
export { RainBackground as Example };
