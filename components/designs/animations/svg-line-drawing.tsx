import { Motion } from "./motion";
export type SvgLineDrawingProps = {
  paths: string[];
  label: string;
  viewBox?: string;
  className?: string;
  duration?: number;
  delay?: number;
  disabled?: boolean;
  color?: string;
};
export function SvgLineDrawing({
  paths,
  label,
  viewBox = "0 0 400 160",
  className = "",
  duration = 1600,
  delay = 0,
  disabled = false,
  color = "#0f766e",
}: SvgLineDrawingProps) {
  return (
    <Motion
      group
      effect="draw"
      duration={duration}
      delay={delay}
      disabled={disabled}
      className={className}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={viewBox}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full"
      >
        {paths.map((d, i) => (
          <path key={i} d={d} data-motion-item pathLength="1" strokeDasharray="1" />
        ))}
      </svg>
    </Motion>
  );
}
