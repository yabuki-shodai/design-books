import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function BilingualHeading({
  level = 2,
  children,
  className = "",
  subtitle = "ABOUT US",
  ...props
}: HeadingProps & { subtitle?: string }) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={`${headingClass}  ${className}`} style={{ ...textStyle(props) }}>
      <>
        <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-slate-500">
          {subtitle}
        </span>
        {children}
      </>
    </Tag>
  );
}
