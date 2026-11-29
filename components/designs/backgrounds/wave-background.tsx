"use client";

import { type ReactNode } from "react";

/**
 * 波の背景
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

const WaveBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-cyan-100 bg-gradient-to-b from-cyan-50 via-sky-50 to-white"
      childrenLayer={
        <>
          <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.45),transparent_58%)]" />
          <svg
            viewBox="0 0 800 260"
            className="absolute inset-x-0 bottom-0 h-40 w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 106C67 88 133 86 200 100C267 114 333 144 400 144C467 144 533 114 600 102C667 90 733 96 800 118V260H0V106Z"
              fill="rgba(125, 211, 252, 0.45)"
            />
            <path
              d="M0 138C67 120 133 126 200 142C267 158 333 184 400 184C467 184 533 156 600 146C667 136 733 142 800 160V260H0V138Z"
              fill="rgba(56, 189, 248, 0.34)"
            />
            <path
              d="M0 176C67 166 133 174 200 188C267 202 333 224 400 224C467 224 533 202 600 192C667 182 733 188 800 204V260H0V176Z"
              fill="rgba(14, 165, 233, 0.32)"
            />
          </svg>
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};

export { WaveBackground };
export { WaveBackground as Example };
