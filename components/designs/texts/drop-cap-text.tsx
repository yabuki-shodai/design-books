import { textStyle, type TextProps } from "./text-props";
export function DropCapText({
  children,
  className = "",
  decorationColor = "#0f766e",
  ...props
}: TextProps) {
  return (
    <p
      className={`max-w-2xl text-base leading-8 text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-6xl first-letter:font-semibold first-letter:leading-none first-letter:text-[var(--drop-color)] [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ "--drop-color": decorationColor, ...textStyle(props) } as React.CSSProperties}
    >
      {children}
    </p>
  );
}
