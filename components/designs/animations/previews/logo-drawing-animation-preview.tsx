import { LogoDrawingAnimation } from "../logo-drawing-animation";
import { PreviewFrame } from "./preview-parts";
export function LogoDrawingAnimationPreview() {
  return (
    <PreviewFrame wide>
      <div className="grid items-center gap-12 sm:grid-cols-2">
        <LogoDrawingAnimation
          paths={[
            "M250 25H150C80 25 80 80 150 80H245C315 80 315 135 245 135H140",
            "M65 20V140M350 20V140",
          ]}
          label="SAMPLE STUDIOの架空ロゴ"
        />
        <div>
          <p className="text-2xl font-semibold tracking-widest">SAMPLE STUDIO</p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            日々の気づきから、次の可能性を。
            <br />
            架空のブランドによるサンプルです。
          </p>
        </div>
      </div>
    </PreviewFrame>
  );
}
