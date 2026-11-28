import { textStyle, type TextProps } from "./text-props";
export function ThreeDText({
  children,
  className = "",
  decorationColor = "#64748b",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-5xl font-black leading-snug text-slate-800 ${className}`}
      style={{
        textShadow: `1px 1px 0 ${decorationColor}, 2px 2px 0 ${decorationColor}, 3px 3px 0 ${decorationColor}, 4px 4px 0 ${decorationColor}, 5px 7px 8px #0f172a30`,
        ...textStyle(props),
      }}
    >
      {children}
    </span>
  );
}
