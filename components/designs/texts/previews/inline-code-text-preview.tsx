import { InlineCodeText } from "../inline-code-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function InlineCodeTextPreview() {
  return (
    <TextPreviewFrame>
      <p className="text-base leading-9 text-slate-700">
        開発サーバーは <InlineCodeText>pnpm dev</InlineCodeText> で起動できます。準備ができたら{" "}
        <InlineCodeText>localhost:3000</InlineCodeText> を開いてください。
      </p>
    </TextPreviewFrame>
  );
}
