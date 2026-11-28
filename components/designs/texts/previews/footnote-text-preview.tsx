import { FootnoteText } from "../footnote-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function FootnoteTextPreview() {
  return (
    <TextPreviewFrame>
      <FootnoteText note="読みやすい行の長さは、文字の大きさや書体、読む環境によって変わります。">
        本文は一行が長くなりすぎないように整えると、次の行へ視線を移しやすくなります。
      </FootnoteText>
    </TextPreviewFrame>
  );
}
