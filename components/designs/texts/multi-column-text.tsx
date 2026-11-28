import { textStyle, type TextProps } from "./text-props";
export function MultiColumnText({
  children,
  className = "",
  columnWidth = "17rem",
  ...props
}: TextProps & { columnWidth?: string }) {
  return (
    <div
      className={`w-full gap-8 text-base leading-8 text-slate-700 [column-rule:1px_solid_#e2e8f0] [line-break:strict] [overflow-wrap:anywhere] [&>p]:mb-5 ${className}`}
      style={{ columns: columnWidth, ...textStyle(props) }}
    >
      {children}
    </div>
  );
}
