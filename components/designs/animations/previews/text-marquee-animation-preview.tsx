import { TextMarqueeAnimation } from "../text-marquee-animation";
import { PreviewFrame } from "./preview-parts";
export function TextMarqueeAnimationPreview() {
  return (
    <PreviewFrame wide>
      <p className="mb-7 text-xs tracking-widest text-slate-500">SAMPLE STUDIO · 架空のブランド</p>
      <TextMarqueeAnimation text="人と、アイデアと、これから。 IDEAS FOR TOMORROW." />
      <p className="mt-8 text-sm leading-7 text-slate-600">
        ともに考え、ともにつくる。私たちは、チームから生まれる可能性を信じています。
      </p>
    </PreviewFrame>
  );
}
