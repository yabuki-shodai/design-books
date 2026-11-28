import { MaskedText } from "../masked-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function MaskedTextPreview() {
  return (
    <TextPreviewFrame>
      <MaskedText text="DEMO-1234-5678-9012" />
    </TextPreviewFrame>
  );
}
