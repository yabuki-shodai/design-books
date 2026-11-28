import { Children } from "react";
import { Motion, type MotionProps } from "./motion";
export function StaggerAnimation({ children, className = "", ...props }: MotionProps) {
  return (
    <Motion {...props} group className={className}>
      {Children.toArray(children).map((child, i) => (
        <div key={i} data-motion-item>
          {child}
        </div>
      ))}
    </Motion>
  );
}
