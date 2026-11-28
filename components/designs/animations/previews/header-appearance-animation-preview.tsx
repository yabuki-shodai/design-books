import { HeaderAppearanceAnimation } from "../header-appearance-animation";
import { PreviewFrame, SampleHeader, CompanyCopy } from "./preview-parts";
export function HeaderAppearanceAnimationPreview() {
  return (
    <>
      <HeaderAppearanceAnimation>
        <header className="border-b border-slate-200 bg-white px-6 py-6">
          <SampleHeader />
        </header>
      </HeaderAppearanceAnimation>
      <PreviewFrame wide>
        <div className="py-16">
          <CompanyCopy />
        </div>
      </PreviewFrame>
    </>
  );
}
