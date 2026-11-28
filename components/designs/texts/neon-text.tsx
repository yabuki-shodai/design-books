import { textStyle, type TextProps } from "./text-props";
export function NeonText({
  children,
  className = "",
  decorationColor = "#0e7490",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-4xl font-semibold leading-snug text-slate-950 ${className}`}
      style={{
        textShadow: `0 0 2px #fff, 0 0 10px ${decorationColor}, 0 0 24px ${decorationColor}80`,
        ...textStyle(props),
      }}
    >
      {children}
    </span>
  );
}
