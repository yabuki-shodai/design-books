import { ContinuousMotion } from "./continuous-motion";
export function TextMarqueeAnimation({
  text,
  duration = 24000,
  disabled = false,
}: {
  text: string;
  duration?: number;
  disabled?: boolean;
}) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="横に流れる内容"
      className="animation-marquee-window overflow-hidden rounded focus-visible:outline-2 focus-visible:outline-teal-700"
    >
      <ContinuousMotion
        duration={duration}
        disabled={disabled}
        easing="linear"
        effect="marquee"
        className="flex w-max"
      >
        <p className="shrink-0 px-6 text-3xl font-semibold tracking-wide text-slate-700 sm:text-5xl">
          {text}
        </p>
        <p
          aria-hidden="true"
          className="shrink-0 px-6 text-3xl font-semibold tracking-wide text-slate-700 sm:text-5xl"
        >
          {text}
        </p>
      </ContinuousMotion>
    </div>
  );
}
