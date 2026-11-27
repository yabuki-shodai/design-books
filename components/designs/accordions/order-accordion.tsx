import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "order-1",
    title: "注文番号 OD-2026-1125",
    description: "2026年11月25日",
    meta: <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-800">配達完了</span>,
    content: (
      <div className="space-y-3">
        <dl className="flex justify-between gap-4">
          <dt>キャンバストート × 1</dt>
          <dd className="tabular-nums">¥4,800</dd>
        </dl>
        <dl className="flex justify-between gap-4 border-t border-neutral-200 pt-3 font-medium">
          <dt>合計（税込）</dt>
          <dd className="tabular-nums">¥5,280</dd>
        </dl>
        <p className="text-xs text-neutral-500">お届け日：2026年11月27日</p>
      </div>
    ),
  },
  {
    id: "order-2",
    title: "注文番号 OD-2026-1127",
    description: "2026年11月27日",
    meta: <span className="rounded-full bg-amber-50 px-2 py-1 text-amber-900">発送準備中</span>,
    content: (
      <dl className="flex justify-between gap-4">
        <dt>リネンシャツ × 1</dt>
        <dd className="tabular-nums">¥7,700（税込）</dd>
      </dl>
    ),
  },
];

export function OrderAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["order-1"]}
      variant="card"
      {...props}
    />
  );
}
