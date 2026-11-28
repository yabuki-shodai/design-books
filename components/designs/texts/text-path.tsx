"use client";
import { useId } from "react";
import type { TextProps } from "./text-props";
import { textStyle } from "./text-props";
export function TextPath({
  text,
  circular = false,
  className = "",
  ...props
}: Omit<TextProps, "children"> & { text: string; circular?: boolean }) {
  const id = useId();
  return (
    <svg
      viewBox={circular ? "0 0 240 240" : "0 0 420 220"}
      className={`w-full ${circular ? "max-w-60" : "max-w-md"} ${className}`}
      role="img"
      aria-label={text}
      style={textStyle(props)}
    >
      <defs>
        <path
          id={id}
          d={
            circular
              ? "M120,120 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0"
              : "M60 110 A150 70 0 0 1 360 110"
          }
        />
      </defs>
      <text
        aria-hidden="true"
        fill="currentColor"
        fontSize={circular ? 18 : 22}
        fontWeight="600"
        letterSpacing="0.1em"
      >
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
