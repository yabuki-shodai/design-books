import { ShadowText } from "../shadow-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function ShadowTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <ShadowText>Make it clear.</ShadowText>
      </div>
    </TextPreviewFrame>
  );
}
