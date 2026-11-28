import { ThreeDText } from "../three-d-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function ThreeDTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <ThreeDText>CREATE</ThreeDText>
      </div>
    </TextPreviewFrame>
  );
}
