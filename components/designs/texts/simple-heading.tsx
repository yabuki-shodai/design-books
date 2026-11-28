import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function SimpleHeading({ level = 2, children, className = "", ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={`${headingClass}  ${className}`} style={{ ...textStyle(props) }}>
      {children}
    </Tag>
  );
}
