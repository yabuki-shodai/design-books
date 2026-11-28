import { Motion, type MotionProps } from "./motion";
export function HeroLineAnimation({ children, className = "", ...props }: MotionProps) {
  return (
    <section className={`px-6 py-20 sm:px-12 ${className}`}>
      <Motion {...props} group effect="draw" duration={1800}>
        <svg
          aria-hidden="true"
          viewBox="0 0 900 90"
          className="mb-10 w-full"
          fill="none"
          stroke="#0f766e"
          strokeWidth="1"
        >
          <path
            data-motion-item
            pathLength="1"
            strokeDasharray="1"
            d="M0 70H300L350 20H600L650 70H900"
          />
        </svg>
      </Motion>
      {children}
    </section>
  );
}
