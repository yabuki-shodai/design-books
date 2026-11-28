import { HighlightText } from "../highlight-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function HighlightTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <HighlightText>ふとした気づきを、残そう。</HighlightText>
      </div>
    </TextPreviewFrame>
  );
}
