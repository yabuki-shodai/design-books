import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function LabelHeading({
  level = 2,
  children,
  className = "",
  label = "特集",
  decorationColor = "#0f766e",
  ...props
}: HeadingProps & { label?: string }) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={`${headingClass}  ${className}`} style={{ ...textStyle(props) }}>
      <>
        <span
          className="mr-3 inline-block rounded px-2 py-1 align-middle text-xs font-semibold text-white"
          style={{ background: decorationColor }}
        >
          {label}
        </span>
        {children}
      </>
    </Tag>
  );
}
