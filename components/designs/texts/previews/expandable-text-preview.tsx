import { ExpandableText } from "../expandable-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function ExpandableTextPreview() {
  return (
    <TextPreviewFrame>
      <ExpandableText lines={3}>
        読みやすい文章は、読む人の時間を大切にします。文字の大きさだけでなく、行間や余白を整えることで、伝えたい内容が自然と届くようになります。画面の広さに合わせて一行の長さを調整し、意味のまとまりを意識して段落を分けましょう。小さな工夫の積み重ねが、心地よい読書体験につながります。
      </ExpandableText>
    </TextPreviewFrame>
  );
}
