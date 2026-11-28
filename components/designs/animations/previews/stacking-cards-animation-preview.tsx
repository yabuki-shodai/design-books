import { StackingCardsAnimation } from "../stacking-cards-animation";
import { RevealIntro, RevealTail, ServiceContent } from "./preview-parts";
import type { CSSProperties } from "react";
export function StackingCardsAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <StackingCardsAnimation>
        {["企画をつくる", "チームで進める", "成果を振り返る"].map((t, i) => (
          <article
            key={t}
            className="animation-stack-card rounded-xl border border-slate-200 bg-white p-8"
            style={{ "--card-index": i } as CSSProperties}
          >
            <p className="mb-5 text-xs text-teal-800">STEP 0{i + 1}</p>
            <ServiceContent title={t} />
          </article>
        ))}
      </StackingCardsAnimation>
      <RevealTail />
    </>
  );
}
