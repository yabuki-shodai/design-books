import { LogoFadeAnimation } from "../logo-fade-animation";
import { PreviewFrame } from "./preview-parts";
import { TrustNote } from "../content";
export function LogoFadeAnimationPreview() {
  return (
    <PreviewFrame wide>
      <TrustNote />
      <LogoFadeAnimation className="grid grid-cols-2 gap-7 text-center sm:grid-cols-5">
        {["SORA", "mori.", "NORTH", "つむぐ", "KAZE"].map((x) => (
          <span key={x} className="text-2xl font-semibold tracking-wider text-slate-600">
            {x}
          </span>
        ))}
      </LogoFadeAnimation>
    </PreviewFrame>
  );
}
