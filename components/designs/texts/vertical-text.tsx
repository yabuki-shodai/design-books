import type { TextProps } from "./text-props";
import { textStyle } from "./text-props";

export const VerticalText = ({ children, className = "", ...props }: TextProps = {}) => {
  return (
    <div
      className={`flex min-h-48 max-w-full items-center justify-center overflow-auto rounded-2xl bg-stone-50 px-6 py-4 ${className}`}
    >
      <div className="flex items-start gap-6">
        <p
          className="text-2xl font-medium tracking-[0.18em] text-slate-900"
          style={{ writingMode: "vertical-rl", maxHeight: "24rem", ...textStyle(props) }}
        >
          {children ?? "季節限定の特集ページ"}
        </p>
        {!children && (
          <p className="text-sm leading-7 text-slate-500" style={{ writingMode: "vertical-rl" }}>
            静かな雰囲気を出したい時に使いやすい表現です
          </p>
        )}
      </div>
    </div>
  );
};
