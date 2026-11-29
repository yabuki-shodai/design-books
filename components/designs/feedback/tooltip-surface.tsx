"use client";

import { type ReactNode, useId, useState } from "react";

/**
 * tooltip-surface.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

function TooltipSurface({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const [dismissed, setDismissed] = useState(false);
  return (
    <span
      className={`group relative inline-flex ${className}`}
      onMouseLeave={() => setDismissed(false)}
      onFocusCapture={() => setDismissed(false)}
      onMouseEnter={() => setDismissed(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setDismissed(true);
      }}
    >
      <button
        type="button"
        aria-describedby={id}
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {label}
      </button>
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-[min(18rem,75vw)] -translate-x-1/2 rounded-lg bg-neutral-900 px-3 py-2 text-left text-xs leading-5 text-white ${dismissed ? "hidden" : "invisible group-hover:visible group-focus-within:visible"}`}
      >
        {children}
      </span>
    </span>
  );
}

export { TooltipSurface };
