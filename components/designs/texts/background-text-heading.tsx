import { headingClass, textStyle, type HeadingProps } from "./text-props";
export function BackgroundTextHeading({
  level = 2,
  children,
  className = "",
  backgroundText = "DESIGN",
  ...props
}: HeadingProps & { backgroundText?: string }) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={`${headingClass} relative isolate py-8 [container-type:inline-size] ${className}`}
      style={{ ...textStyle(props) }}
    >
      <>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center overflow-hidden text-[clamp(3.5rem,12cqi,7rem)] font-black leading-none text-slate-200"
        >
          {backgroundText}
        </span>
        <span className="relative">{children}</span>
      </>
    </Tag>
  );
}
