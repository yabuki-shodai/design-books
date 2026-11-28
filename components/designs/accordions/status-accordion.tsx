import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";
import { CircleCheck } from "lucide-react";

const defaultItems: AccordionItem[] = [
  {
    id: "application",
    title: "お申し込み",
    meta: (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-emerald-800">
        <CircleCheck aria-hidden="true" className="size-3" />
        完了
      </span>
    ),
    content: "2026年11月20日にお申し込みを受け付けました。",
  },
  {
    id: "review",
    title: "内容の確認",
    meta: (
      <span className="rounded-full border border-amber-300 px-2 py-1 text-amber-900">確認中</span>
    ),
    content: "担当者が申請内容を確認しています。通常2営業日以内にご連絡します。",
  },
  {
    id: "start",
    title: "利用開始",
    disabled: true,
    meta: <span className="rounded-full border border-neutral-300 px-2 py-1">準備中</span>,
    content: "確認が完了すると利用を開始できます。",
  },
];

export function StatusAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["review"]}
      variant="card"
      {...props}
    />
  );
}
