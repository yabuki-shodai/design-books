import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function NumberedHeading({
  level = 2,
  children,
  className = "",
  number = "01",
  decorationColor = "#0f766e",
  ...props
}: HeadingProps & { number?: string }) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={`${headingClass}  ${className}`} style={{ ...textStyle(props) }}>
      <>
        <span
          className="mr-4 inline-block font-mono text-lg tabular-nums"
          style={{ color: decorationColor }}
        >
          {number}
          <span className="sr-only">章：</span>
        </span>
        {children}
      </>
    </Tag>
  );
}
