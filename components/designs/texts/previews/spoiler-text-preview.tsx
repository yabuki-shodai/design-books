import { SpoilerText } from "../spoiler-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function SpoilerTextPreview() {
  return (
    <TextPreviewFrame>
      <p className="text-base leading-8 text-slate-700">
        今月のおすすめは、<SpoilerText>手ざわりのよい、生成りのノートです。</SpoilerText>
      </p>
    </TextPreviewFrame>
  );
}
