import { BlockquoteText } from "../blockquote-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function BlockquoteTextPreview() {
  return (
    <TextPreviewFrame>
      <BlockquoteText>
        伝えるために整える。余白や行間も、ことばと同じように、読む人への配慮になります。
      </BlockquoteText>
    </TextPreviewFrame>
  );
}
