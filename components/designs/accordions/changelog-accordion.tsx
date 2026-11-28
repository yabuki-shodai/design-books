import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "v2-4",
    title: "v2.4.0",
    description: "2026年11月25日",
    meta: (
      <span className="rounded border border-blue-200 bg-blue-50 px-2 py-1 text-blue-800">
        機能追加
      </span>
    ),
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>予約の繰り返し設定に対応しました。</li>
        <li>CSV出力に担当者の項目を追加しました。</li>
      </ul>
    ),
  },
  {
    id: "v2-3-1",
    title: "v2.3.1",
    description: "2026年11月18日",
    meta: <span className="rounded border border-neutral-300 px-2 py-1">不具合修正</span>,
    content: "一部の端末で通知設定が保存されない問題を修正しました。",
  },
  {
    id: "v2-3",
    title: "v2.3.0",
    description: "2026年11月10日",
    meta: <span className="rounded border border-neutral-300 px-2 py-1">改善</span>,
    content: "検索条件を変更したときの応答速度を改善しました。",
  },
];

export function ChangelogAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="single"
      defaultOpenIds={["v2-4"]}
      variant="bordered"
      {...props}
    />
  );
}
