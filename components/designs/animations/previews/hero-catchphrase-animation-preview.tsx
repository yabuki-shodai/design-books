import { HeroCatchphraseAnimation } from "../hero-catchphrase-animation";
import { PreviewFrame } from "./preview-parts";
export function HeroCatchphraseAnimationPreview() {
  return (
    <PreviewFrame wide>
      <div className="flex min-h-[65svh] flex-col justify-center gap-7">
        <p className="text-xs tracking-widest text-teal-800">SAMPLE STUDIO · 架空の企業</p>
        <HeroCatchphraseAnimation
          phrases={[
            "チームの情報を、ひとつに。",
            "一人ひとりの力を、未来へ。",
            "働く時間に、新しい余白を。",
          ]}
        />
        <p className="text-sm leading-7 text-slate-600">
          日々の業務をつなぎ、次のアイデアが生まれる時間をつくります。
        </p>
      </div>
    </PreviewFrame>
  );
}
