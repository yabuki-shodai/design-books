import { textStyle, type TextProps } from "./text-props";
export function LeadText({ children, className = "", ...props }: TextProps) {
  return (
    <p
      className={`max-w-2xl text-xl leading-[1.9] font-medium tracking-wide text-slate-700 [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ ...textStyle(props) }}
    >
      {children}
    </p>
  );
}
