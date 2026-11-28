import { Motion, type MotionProps } from "./motion";
import "./animations.css";
export type BrandEffect = "gradient" | "geometric" | "line" | "circle" | "blob" | "wave" | "light";
export function BrandSurface({
  effect,
  children,
  className = "",
  ...props
}: MotionProps & { effect: BrandEffect }) {
  return (
    <section
      className={`animation-brand-surface relative isolate overflow-hidden rounded-xl bg-stone-50 px-6 py-16 sm:px-10 ${className}`}
    >
      {effect === "gradient" && (
        <Motion
          {...props}
          repeat
          effect="pan"
          duration={14000}
          className="pointer-events-none absolute -inset-10 -z-10 bg-[linear-gradient(120deg,#f0fdfa,#fef3c7,#e0f2fe)]"
        >
          <span />
        </Motion>
      )}
      {effect === "geometric" && (
        <Motion
          {...props}
          repeat
          effect="float"
          distance={15}
          duration={7000}
          className="pointer-events-none absolute -right-10 top-8 -z-10 size-64 rotate-12 rounded-[2.5rem] border border-teal-900/15 bg-teal-100/30"
        >
          <span />
        </Motion>
      )}
      {effect === "line" && (
        <Motion
          {...props}
          repeat
          effect="line"
          duration={4000}
          className="pointer-events-none absolute right-0 top-12 -z-10 h-px w-2/3 origin-right bg-teal-700/40"
        >
          <span />
        </Motion>
      )}
      {effect === "circle" && (
        <Motion
          {...props}
          repeat
          effect="pulse"
          duration={6000}
          className="pointer-events-none absolute -right-20 top-0 -z-10 size-80 rounded-full border border-teal-800/20"
        >
          <span />
        </Motion>
      )}
      {effect === "blob" && (
        <Motion
          {...props}
          repeat
          effect="morph"
          duration={8000}
          className="pointer-events-none absolute -right-16 top-0 -z-10 size-80 rounded-[40%] bg-teal-100/60"
        >
          <span />
        </Motion>
      )}
      {effect === "wave" && (
        <Motion
          {...props}
          repeat
          effect="pan"
          duration={10000}
          className="pointer-events-none absolute -bottom-5 inset-x-0 -z-10"
        >
          <svg
            viewBox="0 0 800 150"
            fill="none"
            stroke="#0f766e"
            strokeOpacity=".25"
            aria-hidden="true"
          >
            <path d="M-50 80Q150-50 350 80T850 80M-50 100Q150-30 350 100T850 100" />
          </svg>
        </Motion>
      )}
      {effect === "light" && (
        <Motion
          {...props}
          effect="sweep"
          duration={2200}
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(110deg,transparent_35%,#ffffff90_50%,transparent_65%)]"
        >
          <span />
        </Motion>
      )}
      {children}
    </section>
  );
}
