import { textStyle, type TextProps } from "./text-props";
export function ResponsiveText({
  children,
  className = "",
  minSize = "1.5rem",
  maxSize = "5rem",
  ...props
}: TextProps & { minSize?: string; maxSize?: string }) {
  return (
    <div className="w-full min-w-0 [container-type:inline-size]">
      <p
        className={`font-bold leading-snug tracking-tight [overflow-wrap:anywhere] [text-wrap:balance] ${className}`}
        style={{ fontSize: `clamp(${minSize}, 9cqi, ${maxSize})`, ...textStyle(props) }}
      >
        {children}
      </p>
    </div>
  );
}
