import { textStyle, type TextProps } from "./text-props";
export function OutlineText({
  children,
  className = "",
  decorationColor = "#334155",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-5xl font-black leading-snug ${className}`}
      style={{
        WebkitTextStroke: `1.5px ${decorationColor}`,
        color: "transparent",
        ...textStyle(props),
      }}
    >
      {children}
    </span>
  );
}
