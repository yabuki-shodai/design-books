"use client";

import { type ReactNode } from "react";

/**
 * 花の背景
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

const flowers = [
  { left: "4%", size: 38, delay: "-2s", duration: "12s" },
  { left: "18%", size: 24, delay: "-7s", duration: "14s" },
  { left: "32%", size: 32, delay: "-4s", duration: "11s" },
  { left: "48%", size: 20, delay: "-9s", duration: "15s" },
  { left: "64%", size: 36, delay: "-5s", duration: "13s" },
  { left: "80%", size: 26, delay: "-8s", duration: "12s" },
  { left: "94%", size: 42, delay: "-3s", duration: "14s" },
];

const Sakura = () => {
  return (
    <svg viewBox="0 0 100 100" fill="none" className="h-full w-full" aria-hidden="true">
      {/* 花弁 */}
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path
            d="
              M50 51
              C30 40 28 17 43 8
              L50 16
              L57 8
              C72 17 70 40 50 51
              Z
            "
            fill="#F9C5DA"
            stroke="#F3A9C5"
            strokeWidth="0.8"
          />

          <path d="M50 48 Q45 30 50 19" stroke="#EFA6C1" strokeWidth="0.8" opacity="0.6" />
        </g>
      ))}

      {/* 花の中心 */}
      <circle cx="50" cy="50" r="8" fill="#F3A6C1" />

      {/* 雄しべ */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path d="M50 50 L50 36" stroke="#D9779E" strokeWidth="1" />
          <circle cx="50" cy="36" r="1.8" fill="#D9779E" />
        </g>
      ))}

      <circle cx="50" cy="50" r="3" fill="#FCE7A5" />
    </svg>
  );
};

const petals = [
  { left: "8%", size: 14, delay: "-1s", duration: "8s" },
  { left: "16%", size: 10, delay: "-5s", duration: "10s" },
  { left: "28%", size: 16, delay: "-3s", duration: "9s" },
  { left: "40%", size: 12, delay: "-7s", duration: "11s" },
  { left: "54%", size: 14, delay: "-2s", duration: "8s" },
  { left: "66%", size: 10, delay: "-6s", duration: "10s" },
  { left: "76%", size: 16, delay: "-4s", duration: "9s" },
  { left: "88%", size: 12, delay: "-8s", duration: "12s" },
];

const SakuraPetal = () => {
  return (
    <svg viewBox="0 0 24 32" fill="none" className="h-full w-full" aria-hidden="true">
      <path
        d="
          M12 31
          C-3 22 0 7 8 2
          L12 7
          L16 2
          C24 7 27 22 12 31
          Z
        "
        fill="#F5B4CE"
        stroke="#EDA1BF"
        strokeWidth="0.5"
      />

      <path d="M12 28 Q8 16 12 9" stroke="#E89AB8" strokeWidth="0.6" opacity="0.7" />
    </svg>
  );
};

const FlowerBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <>
      <style>{`
        @keyframes flower-background-fall {
          0% {
            top: -20%;
            transform: translateX(0) rotate(0deg);
            opacity: 0;
          }

          10% {
            opacity: 0.9;
          }

          30% {
            transform: translateX(24px) rotate(80deg);
          }

          60% {
            transform: translateX(-18px) rotate(180deg);
          }

          90% {
            opacity: 0.8;
          }

          100% {
            top: 110%;
            transform: translateX(30px) rotate(280deg);
            opacity: 0;
          }
        }

        @keyframes flower-background-sway {
          0%, 100% {
            transform: rotateY(0deg);
          }

          50% {
            transform: rotateY(65deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .flower-background-particle {
            animation-play-state: paused !important;
          }

          .flower-background-particle-inner {
            animation: none !important;
          }
        }
      `}</style>

      <BackgroundShell
        className={className}
        contentClassName={contentClassName}
        backgroundClassName="relative overflow-hidden rounded-2xl border border-rose-100 bg-gradient-to-b from-[#fce7f3] via-[#fff1f5] to-[#fffafa]"
        childrenLayer={
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* 淡い背景色 */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,114,182,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(251,207,232,0.65),transparent_50%)]" />

            {/* 桜の花 */}
            {flowers.map((flower) => (
              <div
                key={flower.left}
                className="flower-background-particle absolute"
                style={{
                  left: flower.left,
                  top: "-20%",
                  width: flower.size,
                  height: flower.size,
                  animationName: "flower-background-fall",
                  animationDuration: flower.duration,
                  animationDelay: flower.delay,
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  filter: "drop-shadow(0 2px 4px rgba(219, 112, 147, 0.12))",
                }}
              >
                <Sakura />
              </div>
            ))}

            {/* 舞い散る花びら */}
            {petals.map((petal) => (
              <div
                key={petal.left}
                className="flower-background-particle absolute"
                style={{
                  left: petal.left,
                  top: "-20%",
                  width: petal.size,
                  height: petal.size * 1.4,
                  animationName: "flower-background-fall",
                  animationDuration: petal.duration,
                  animationDelay: petal.delay,
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                }}
              >
                <div
                  className="flower-background-particle-inner h-full w-full"
                  style={{
                    animation: "flower-background-sway 3s ease-in-out infinite",
                  }}
                >
                  <SakuraPetal />
                </div>
              </div>
            ))}
          </div>
        }
      >
        {children}
      </BackgroundShell>
    </>
  );
};

export { FlowerBackground };
export { FlowerBackground as Example };
