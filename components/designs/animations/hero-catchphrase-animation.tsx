import { RotatingContent } from "./rotating-content";
export function HeroCatchphraseAnimation({
  phrases,
  interval,
  className = "",
}: {
  phrases: string[];
  interval?: number;
  className?: string;
}) {
  return (
    <RotatingContent
      items={phrases.map((p) => (
        <p key={p} className="text-3xl font-semibold leading-normal sm:text-5xl">
          {p}
        </p>
      ))}
      interval={interval}
      className={className}
    />
  );
}
