import { textStyle, type TextProps } from "./text-props";
export function UnderlineText({
  children,
  className = "",
  decorationColor = "#b45309",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-3xl font-semibold leading-relaxed underline decoration-wavy decoration-2 underline-offset-8 ${className}`}
      style={{ textDecorationColor: decorationColor, ...textStyle(props) }}
    >
      {children}
    </span>
  );
}
