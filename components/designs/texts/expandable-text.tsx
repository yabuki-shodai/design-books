"use client";
import { useId, useState } from "react";
import { TextClamp } from "./text-clamp";
import type { TextProps } from "./text-props";
export function ExpandableText({
  children,
  lines = 3,
  className = "",
  ...props
}: TextProps & { lines?: number }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  return (
    <div className={`w-full max-w-2xl ${className}`}>
      <div id={id}>
        <TextClamp
          {...props}
          lines={lines}
          style={{
            ...props.style,
            ...(expanded ? { display: "block", WebkitLineClamp: "unset" } : {}),
          }}
        >
          {children}
        </TextClamp>
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className="mt-3 rounded text-sm font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
      >
        {expanded ? "折りたたむ" : "続きを読む"}
      </button>
    </div>
  );
}
