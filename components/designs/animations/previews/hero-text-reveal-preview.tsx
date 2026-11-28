import { HeroTextReveal } from "../hero-text-reveal";
import { PreviewFrame, Photo } from "./preview-parts";
export function HeroTextRevealPreview() {
  return (
    <PreviewFrame wide>
      <div className="grid items-center gap-10 py-16 md:grid-cols-2">
        <HeroTextReveal>
          <p className="text-xs tracking-widest text-teal-800">SAMPLE STUDIO · 架空の企業</p>
          <h2 className="text-4xl font-semibold leading-normal">
            働く時間に、
            <br />
            新しい余白を。
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            チームの情報をつなぎ、本当に大切な仕事に向き合える毎日へ。
          </p>
        </HeroTextReveal>
        <div className="aspect-[4/3] overflow-hidden rounded-xl">
          <Photo />
        </div>
      </div>
    </PreviewFrame>
  );
}
