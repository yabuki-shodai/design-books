import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function UnderlineHeading({
  level = 2,
  children,
  className = "",
  decorationColor = "#1d4ed8",
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={`${headingClass} border-b-2 pb-3 ${className}`}
      style={{ borderColor: decorationColor, ...textStyle(props) }}
    >
      {children}
    </Tag>
  );
}
