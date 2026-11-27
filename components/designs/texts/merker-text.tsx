import type { ComponentPropsWithoutRef } from "react";

type TextMarkerProps = ComponentPropsWithoutRef<"mark"> & {
  color?: string;
  variant?: "full" | "half";
};

export function TextMarker({
  color = "#d6ebf7",
  variant = "half",
  style,
  ...props
}: TextMarkerProps) {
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
