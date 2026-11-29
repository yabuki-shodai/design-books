"use client";

import { type ReactNode } from "react";

/**
 * スポットライト背景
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

const SpotlightBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-gray-200 bg-[#0f172a]"
      childrenLayer={
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.32),transparent_34%),radial-gradient(circle_at_70%_40%,rgba(16,185,129,0.24),transparent_26%)]" />
          <div className="absolute inset-0 opacity-30">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
          </div>
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};

export { SpotlightBackground };
export { SpotlightBackground as Example };
