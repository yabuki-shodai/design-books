import { RubyText } from "../ruby-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function RubyTextPreview() {
  return (
    <TextPreviewFrame>
      <p className="text-2xl leading-[2.5] text-slate-800">
        <RubyText reading="ことば">言葉</RubyText>を整え、<RubyText reading="ここち">心地</RubyText>
        よく伝える。
      </p>
    </TextPreviewFrame>
  );
}
