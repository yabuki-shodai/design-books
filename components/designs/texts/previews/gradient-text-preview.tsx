import { GradientText } from "../gradient-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function GradientTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <GradientText>彩りのある毎日へ</GradientText>
      </div>
    </TextPreviewFrame>
  );
}
