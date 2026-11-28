import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function LineHeading({
  level = 2,
  children,
  className = "",
  decorationColor = "#cbd5e1",
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={`${headingClass} flex items-center justify-center gap-4 text-center ${className}`}
      style={{ ...textStyle(props) }}
    >
      <>
        <span
          aria-hidden="true"
          className="h-px min-w-4 flex-1"
          style={{ background: decorationColor }}
        />
        <span className="max-w-[80%]">{children}</span>
        <span
          aria-hidden="true"
          className="h-px min-w-4 flex-1"
          style={{ background: decorationColor }}
        />
      </>
    </Tag>
  );
}
