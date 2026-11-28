import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function AccentHeading({
  level = 2,
  children,
  className = "",
  decorationColor = "#0f766e",
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={`${headingClass} border-l-4 pl-4 ${className}`}
      style={{ borderColor: decorationColor, ...textStyle(props) }}
    >
      {children}
    </Tag>
  );
}
