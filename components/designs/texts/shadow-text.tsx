import { textStyle, type TextProps } from "./text-props";
export function ShadowText({
  children,
  className = "",
  decorationColor = "#94a3b8",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-4xl font-extrabold leading-snug text-slate-900 ${className}`}
      style={{ textShadow: `3px 4px 0 ${decorationColor}`, ...textStyle(props) }}
    >
      {children}
    </span>
  );
}
