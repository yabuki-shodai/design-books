import { ScrollTimelineAnimation } from "../scroll-timeline-animation";
import { RevealIntro, RevealTail } from "./preview-parts";
export function ScrollTimelineAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <ScrollTimelineAnimation>
        {["2020", "2023", "2026"].map((year, i) => (
          <section
            className="animation-scroll-panel border-l-2 border-teal-700 pl-8"
            key={year}
            data-scroll-panel
          >
            <time className="text-5xl font-semibold text-teal-800">{year}</time>
            <h2 className="mt-6 text-2xl font-semibold">
              {["チームの第一歩", "新サービスを公開", "次の可能性へ"][i]}
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">
              架空の企業沿革です。日々の取り組みを積み重ね、新しい価値を届けます。
            </p>
          </section>
        ))}
      </ScrollTimelineAnimation>
      <RevealTail />
    </>
  );
}
