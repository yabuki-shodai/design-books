import { Motion } from "./motion";
export function MilestoneAnimation({
  items,
  duration = 800,
  staggerDelay = 220,
  disabled = false,
}: {
  items: { year: string; text: string }[];
  duration?: number;
  staggerDelay?: number;
  disabled?: boolean;
}) {
  return (
    <Motion group effect="up" duration={duration} staggerDelay={staggerDelay} disabled={disabled}>
      <ol className="border-l border-teal-200 pl-6">
        {items.map((item) => (
          <li
            data-motion-item
            key={item.year}
            className="relative pb-8 before:absolute before:-left-[29px] before:top-2 before:size-2 before:rounded-full before:bg-teal-700"
          >
            <time className="text-sm font-semibold text-teal-800">{item.year}</time>
            <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
          </li>
        ))}
      </ol>
    </Motion>
  );
}
