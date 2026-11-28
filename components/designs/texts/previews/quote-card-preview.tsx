import { QuoteCard } from "../quote-card";
import { TextPreviewFrame } from "./text-preview-frame";

export function QuoteCardPreview() {
  return (
    <TextPreviewFrame>
      <QuoteCard author="編集チーム">
        よい文章は、読む人に次の一歩をそっと手渡してくれる。
      </QuoteCard>
    </TextPreviewFrame>
  );
}
