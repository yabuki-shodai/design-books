"use client";
import { useId } from "react";
import { textStyle, type TextProps } from "./text-props";
export function FootnoteText({
  children,
  note,
  number = 1,
  className = "",
  ...props
}: TextProps & { note: string; number?: number }) {
  const id = useId();
  return (
    <div className={`max-w-2xl text-slate-700 ${className}`} style={textStyle(props)}>
      <p className="text-base leading-8 [overflow-wrap:anywhere]">
        {children}
        <sup>
          <a
            id={`${id}-ref`}
            href={`#${id}-note`}
            aria-label={`注釈${number}`}
            className="ml-1 text-blue-700 underline underline-offset-2 focus-visible:outline-2"
          >
            [{number}]
          </a>
        </sup>
      </p>
      <aside
        id={`${id}-note`}
        aria-label={`注釈${number}`}
        className="mt-5 border-t border-slate-200 pt-3 text-sm leading-6"
      >
        <a
          href={`#${id}-ref`}
          aria-label={`注釈${number}の本文に戻る`}
          className="mr-2 text-blue-700 underline focus-visible:outline-2"
        >
          {number}.
        </a>
        {note}
      </aside>
    </div>
  );
}
