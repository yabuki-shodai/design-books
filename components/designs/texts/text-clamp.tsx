import { textStyle, type TextProps } from "./text-props";
export function TextClamp({
  children,
  lines = 3,
  className = "",
  ...props
}: TextProps & { lines?: number }) {
  return (
    <p
      className={`overflow-hidden text-base leading-8 text-slate-700 [display:-webkit-box] [-webkit-box-orient:vertical] [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ WebkitLineClamp: Math.max(1, Math.floor(lines)), ...textStyle(props) }}
    >
      {children}
    </p>
  );
}
