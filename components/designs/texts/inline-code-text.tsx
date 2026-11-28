import { textStyle, type TextProps } from "./text-props";
export function InlineCodeText({ children, className = "", ...props }: TextProps) {
  return (
    <code
      className={`rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-rose-800 [overflow-wrap:anywhere] ${className}`}
      style={{ ...textStyle(props) }}
    >
      {children}
    </code>
  );
}
