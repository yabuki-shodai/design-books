import { MultiColumnText } from "../multi-column-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function MultiColumnTextPreview() {
  return (
    <TextPreviewFrame wide>
      <MultiColumnText>
        <p>
          読みやすい文章は、読む人の時間を大切にします。文字の大きさだけでなく、行間や余白を整えることで、伝えたい内容が自然と届くようになります。画面の広さに合わせて一行の長さを調整し、意味のまとまりを意識して段落を分けましょう。小さな工夫の積み重ねが、心地よい読書体験につながります。
        </p>
        <p>
          段組みは、読みものやインタビューなど、まとまった内容を見渡したいときに役立ちます。段の間に適度な余白を取り、視線が迷わないように整えます。
        </p>
        <p>
          スマートフォンのような小さな画面では、一段にまとめることで無理なく読み進められます。どの画面でも文章の流れが途切れないことを大切にしましょう。
        </p>
      </MultiColumnText>
    </TextPreviewFrame>
  );
}
