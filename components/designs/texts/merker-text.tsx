"use client";

import { type ComponentPropsWithoutRef } from "react";

/**
 * merker-text.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type TextMarkerProps = ComponentPropsWithoutRef<"mark"> & {
  color?: string;
  variant?: "full" | "half";
};

function TextMarker({ color = "#d6ebf7", variant = "half", style, ...props }: TextMarkerProps) {
  return (
    <mark
      data-slot="text-marker"
      data-variant={variant}
      className="rounded-[3px] bg-transparent px-[0.3em] pt-[0.1em] text-inherit [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
      style={{
        ...(variant === "full"
          ? { backgroundColor: color }
          : { boxShadow: `inset 0 -0.45em 0 ${color}` }),
        ...style,
      }}
      {...props}
    />
  );
}

export { TextMarker };
