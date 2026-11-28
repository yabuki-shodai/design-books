import { HeroLogoReveal } from "../hero-logo-reveal";
import { PreviewFrame } from "./preview-parts";
export function HeroLogoRevealPreview() {
  return (
    <PreviewFrame wide>
      <div className="flex min-h-[65svh] flex-col justify-center">
        <HeroLogoReveal>
          <p className="mb-5 text-xs tracking-widest text-slate-500">架空のブランド</p>
          <p className="text-[clamp(2.5rem,8vw,6rem)] font-semibold tracking-[.12em]">
            SAMPLE STUDIO
          </p>
          <p className="mt-7 text-sm text-slate-600">働く時間に、新しい余白を。</p>
        </HeroLogoReveal>
      </div>
    </PreviewFrame>
  );
}
