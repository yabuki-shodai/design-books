import { UnderlineText } from "../underline-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function UnderlineTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <UnderlineText>大切なことば</UnderlineText>
      </div>
    </TextPreviewFrame>
  );
}
