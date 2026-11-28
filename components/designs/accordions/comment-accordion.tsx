import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "comment-1",
    title: "yabuki shodai",
    description: "2026年11月25日 10:30",
    meta: <span>返信2件</span>,
    content: (
      <div className="space-y-4">
        <p>フォームのエラー表示は、入力欄の近くに配置すると分かりやすいですね。</p>
        <NativeAccordion
          mode="multiple"
          variant="filled"
          items={[
            {
              id: "replies",
              title: "返信を表示（2件）",
              content: (
                <ul className="space-y-4">
                  <li>
                    <p className="font-medium text-neutral-900">佐藤 健</p>
                    <p>キーボード操作でも確認しやすくなりました。</p>
                  </li>
                  <li>
                    <p className="font-medium text-neutral-900">鈴木 美咲</p>
                    <p>ラベルとの関連付けも大切ですね。</p>
                  </li>
                </ul>
              ),
            },
          ]}
        />
      </div>
    ),
  },
  {
    id: "comment-2",
    title: "田中 直樹",
    description: "2026年11月25日 14:10",
    meta: <span>返信なし</span>,
    content: "モバイルではボタンの操作領域を広めに取ると使いやすくなります。",
  },
];

export function CommentAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["comment-1"]}
      variant="borderless"
      {...props}
    />
  );
}
