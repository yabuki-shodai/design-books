import { BeforeAfterAnimation } from "../before-after-animation";
import { PreviewFrame } from "./preview-parts";
export function BeforeAfterAnimationPreview() {
  return (
    <PreviewFrame wide>
      <BeforeAfterAnimation
        before={
          <div>
            <h2 className="mb-6 text-xl font-semibold">導入前：情報が分散</h2>
            <p className="text-sm leading-8 text-slate-600">
              メール、表計算、メモを行き来して確認。
              <br />
              最新の資料がどれか、探す時間がかかります。
            </p>
          </div>
        }
        after={
          <div>
            <h2 className="mb-6 text-xl font-semibold">導入後：ひとつに集約</h2>
            <p className="text-sm leading-8 text-teal-900">
              必要な情報を、一画面で確認。
              <br />
              最新の状況を共有し、次の仕事へ進めます。
            </p>
          </div>
        }
      />
    </PreviewFrame>
  );
}
