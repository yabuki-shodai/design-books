import { NumberedHeading } from "../numbered-heading";
import { TextPreviewFrame } from "./text-preview-frame";

export function NumberedHeadingPreview() {
  return (
    <TextPreviewFrame>
      <NumberedHeading number="02">アイデアをかたちに</NumberedHeading>
    </TextPreviewFrame>
  );
}
