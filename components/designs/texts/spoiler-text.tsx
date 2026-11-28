"use client";
import { useId, useState } from "react";
import type { ReactNode } from "react";
export function SpoilerText({
  children,
  label = "内容を表示",
  className = "",
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  const [shown, setShown] = useState(false);
  const id = useId();
  return (
    <span className={`inline-flex max-w-full flex-wrap items-center gap-3 ${className}`}>
      <span
        id={id}
        hidden={!shown}
        className="rounded bg-slate-100 px-2 py-1 leading-7 [overflow-wrap:anywhere]"
      >
        {children}
      </span>
      <button
        type="button"
        aria-expanded={shown}
        aria-controls={id}
        onClick={() => setShown(!shown)}
        className="rounded bg-slate-800 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        {shown ? "内容を隠す" : label}
      </button>
    </span>
  );
}
