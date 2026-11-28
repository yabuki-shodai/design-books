import { Motion, type MotionProps } from "./motion";
export function HeroLayerAnimation({ children, className = "", ...props }: MotionProps) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-stone-50 px-6 py-24 sm:px-12 ${className}`}
    >
      <Motion
        {...props}
        repeat
        effect="float"
        duration={8000}
        distance={18}
        className="pointer-events-none absolute right-[-8%] top-8 -z-10 h-80 w-80 rounded-[35%] border border-teal-800/15 bg-teal-100/40"
      >
        <span />
      </Motion>
      <Motion
        {...props}
        repeat
        effect="float"
        duration={11000}
        distance={35}
        className="pointer-events-none absolute -bottom-24 right-20 -z-10 h-64 w-96 rounded-[45%] border border-stone-300 bg-stone-200/40"
      >
        <span />
      </Motion>
      {children}
    </section>
  );
}
