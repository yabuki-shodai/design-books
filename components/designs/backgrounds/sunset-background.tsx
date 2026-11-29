"use client";

import { type ReactNode } from "react";

/**
 * 夕焼け背景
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

const SunsetBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-orange-100 bg-[linear-gradient(180deg,#433875_0%,#a05b91_30%,#f58c85_60%,#ffc77d_85%,#ffe1a0_100%)]"
      childrenLayer={
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* 夕焼けの光 */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_65%,rgba(255,240,173,0.7),transparent_55%)]" />

          {/* 太陽 */}
          <div className="absolute left-1/2 top-[65%] size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff1bd] shadow-[0_0_60px_20px_rgba(255,220,140,0.35)]" />

          {/* 地平線付近の霞 */}
          <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(180deg,transparent,rgba(255,190,130,0.3))]" />

          {/* 山のシルエット */}
          <svg
            viewBox="0 0 800 220"
            className="absolute inset-x-0 bottom-0 h-[55%] w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* 遠景 */}
            <path
              d="
                M0 120
                L70 80
                L135 105
                L225 45
                L305 110
                L380 125
                L480 70
                L550 100
                L650 50
                L730 100
                L800 75
                V220 H0 Z
              "
              fill="#93617e"
            />

            {/* 中景 */}
            <path
              d="
                M0 150
                Q85 85 180 135
                T375 160
                Q490 110 575 135
                T800 115
                V220 H0 Z
              "
              fill="#654463"
            />

            {/* 近景 */}
            <path
              d="
                M0 185
                Q120 145 215 185
                T425 200
                Q530 155 635 180
                T800 160
                V220 H0 Z
              "
              fill="#352c49"
            />
          </svg>

          {/* 下部の陰影 */}
          <div className="absolute inset-x-0 bottom-0 h-[15%] bg-gradient-to-t from-[#211a35]/40 to-transparent" />
        </div>
      }
    >
      {children}
    </BackgroundShell>
  );
};

export { SunsetBackground };
export { SunsetBackground as Example };
