import { OutlineText } from "../outline-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function OutlineTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <OutlineText>DESIGN</OutlineText>
      </div>
    </TextPreviewFrame>
  );
}
