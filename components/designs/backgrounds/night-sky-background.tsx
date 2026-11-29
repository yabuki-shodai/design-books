"use client";

import { type ReactNode } from "react";

/**
 * 夜空の背景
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

const stars = Array.from({ length: 60 }, (_, i) => ({
  left: `${((i * 137 + 23) % 1000) / 10}%`,
  top: `${((i * 73 + 11) % 1000) / 10}%`,
  size: i % 7 === 0 ? 2.5 : 1.2,
  opacity: 0.25 + (i % 5) * 0.15,
}));

const NightSkyBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-slate-700 bg-[linear-gradient(180deg,#020617_0%,#0f172a_55%,#1e293b_100%)]"
      childrenLayer={
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* 夜空の淡い光 */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(59,130,246,0.15),transparent_70%)]" />

          {/* 星空 */}
          {stars.map((star, index) => (
            <span
              key={index}
              className="absolute rounded-full bg-white"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                opacity: star.opacity,
                boxShadow: star.size > 2 ? "0 0 6px rgba(255,255,255,0.6)" : "none",
              }}
            />
          ))}

          {/* 月の周囲の光 */}
          <div className="absolute right-[5%] top-[2%] size-36 rounded-full bg-amber-100/10 blur-2xl" />

          {/* 三日月 */}
          <div
            className="absolute right-[10%] top-[12%] size-16 rounded-full bg-[#fef3c7] drop-shadow-[0_0_16px_rgba(254,243,199,0.4)]"
            style={{
              maskImage: "radial-gradient(circle at 70% 35%, transparent 53%, black 55%)",
            }}
          />

          {/* 地平線付近の光 */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(56,189,248,0.12),transparent_75%)]" />
        </div>
      }
    >
      {children}
    </BackgroundShell>
  );
};

export { NightSkyBackground };
export { NightSkyBackground as Example };
