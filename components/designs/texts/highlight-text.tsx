import { TextMarker } from "./merker-text";
import { textStyle, type TextProps } from "./text-props";
export function HighlightText({
  children,
  className = "",
  decorationColor = "#fde68a",
  ...props
}: TextProps) {
  return (
    <TextMarker
      color={decorationColor}
      className={`rounded-sm px-1 text-inherit [box-decoration-break:clone] ${className}`}
      style={textStyle(props)}
    >
      {children}
    </TextMarker>
  );
}
