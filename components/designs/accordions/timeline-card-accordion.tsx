import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "release",
    title: "正式リリース",
    description: "2026年11月25日",
    meta: <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-800">完了</span>,
    content: (
      <div className="space-y-3">
        <p>予約機能を全プランで利用できるようになりました。</p>
        <ul className="list-disc pl-5">
          <li>日時の変更・キャンセル</li>
          <li>担当者別の空き状況</li>
        </ul>
      </div>
    ),
  },
  {
    id: "trial",
    title: "先行公開",
    description: "2026年11月10日",
    content: "一部の利用者からフィードバックをいただき、操作手順と通知内容を改善しました。",
  },
  {
    id: "design",
    title: "設計・開発",
    description: "2026年10月1日",
    content: "利用者へのヒアリングをもとに画面構成と予約フローを設計しました。",
  },
];

export function TimelineCardAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["release"]}
      variant="timeline-card"
      {...props}
    />
  );
}
