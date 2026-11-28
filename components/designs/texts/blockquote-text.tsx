import { textStyle, type TextProps } from "./text-props";
export function BlockquoteText({
  children,
  cite,
  className = "",
  decorationColor = "#0f766e",
  ...props
}: TextProps & { cite?: string }) {
  return (
    <blockquote
      cite={cite}
      className={`max-w-2xl border-l-4 pl-5 text-base leading-8 text-slate-700 [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ borderColor: decorationColor, ...textStyle(props) }}
    >
      {children}
    </blockquote>
  );
}
