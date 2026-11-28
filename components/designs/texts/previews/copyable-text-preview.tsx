import { CopyableText } from "../copyable-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function CopyableTextPreview() {
  return (
    <TextPreviewFrame>
      <CopyableText text="https://example.com/design-notes" />
    </TextPreviewFrame>
  );
}
