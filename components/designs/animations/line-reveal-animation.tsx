import { Motion, type MotionProps } from "./motion";
export function LineRevealAnimation({ children, className = "", ...props }: MotionProps) {
  return (
    <div className={className}>
      <Motion {...props} group effect="line">
        <div
          aria-hidden="true"
          data-motion-item
          className="mb-7 h-px w-24 origin-left bg-teal-700"
        />
      </Motion>
      {children}
    </div>
  );
}
