import { TextPath } from "./text-path";
import type { TextProps } from "./text-props";
export const CurvedText = ({
  text = "NEW ARRIVAL SPRING COLLECTION",
  className = "",
  ...props
}: Omit<TextProps, "children"> & { text?: string } = {}) => (
  <div
    className={`relative flex items-center justify-center rounded-2xl bg-slate-50 px-4 py-6 ${className}`}
  >
    <div className="relative w-full max-w-md">
      <svg viewBox="0 0 420 220" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <ellipse
          cx="210"
          cy="110"
          rx="150"
          ry="70"
          fill="none"
          stroke="rgb(226 232 240)"
          strokeDasharray="6 8"
        />
      </svg>
      <TextPath text={text} {...props} />
    </div>
  </div>
);
