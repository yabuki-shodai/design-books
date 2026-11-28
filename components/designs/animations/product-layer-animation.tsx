import { Motion, type MotionProps } from "./motion";
export function ProductLayerAnimation({ children, className = "", ...props }: MotionProps) {
  return (
    <Motion
      {...props}
      group
      effect="layer"
      distance={70}
      staggerDelay={250}
      className={`space-y-4 [perspective:1200px] ${className}`}
    >
      {children}
    </Motion>
  );
}
