import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "chapter-1",
    title: "第1章 HTMLの基本",
    meta: <span className="text-neutral-500">3講座・45分</span>,
    content: (
      <ol className="divide-y divide-neutral-100">
        <li className="flex justify-between gap-4 py-2">
          <span>文書の構造</span>
          <span className="tabular-nums">15分</span>
        </li>
        <li className="flex justify-between gap-4 py-2">
          <span>見出しと段落</span>
          <span className="tabular-nums">10分</span>
        </li>
        <li className="flex justify-between gap-4 py-2">
          <span>フォームの作成</span>
          <span className="tabular-nums">20分</span>
        </li>
      </ol>
    ),
  },
  {
    id: "chapter-2",
    title: "第2章 CSSレイアウト",
    meta: <span className="text-neutral-500">2講座・40分</span>,
    content: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Flexboxによる配置（20分）</li>
        <li>Gridによる段組み（20分）</li>
      </ol>
    ),
  },
  {
    id: "chapter-3",
    title: "第3章 レスポンシブ対応",
    meta: <span className="text-neutral-500">2講座・30分</span>,
    content: "画面幅に応じたレイアウトと、モバイルでの操作性を学びます。",
  },
];

export function CurriculumAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="single"
      defaultOpenIds={["chapter-1"]}
      variant="bordered"
      {...props}
    />
  );
}
