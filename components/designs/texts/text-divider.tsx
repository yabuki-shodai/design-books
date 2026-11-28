import { textStyle, type TextProps } from "./text-props";
export function TextDivider({
  children,
  className = "",
  decorationColor = "#cbd5e1",
  ...props
}: TextProps) {
  return (
    <div
      className={`flex w-full items-center gap-4 text-sm text-slate-600 ${className}`}
      style={textStyle(props)}
    >
      <span
        aria-hidden="true"
        className="h-px min-w-4 flex-1"
        style={{ background: decorationColor }}
      />
      <span className="max-w-[75%] text-center [overflow-wrap:anywhere]">{children}</span>
      <span
        aria-hidden="true"
        className="h-px min-w-4 flex-1"
        style={{ background: decorationColor }}
      />
    </div>
  );
}
