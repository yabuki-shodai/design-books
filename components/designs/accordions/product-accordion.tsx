import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "description",
    title: "商品説明",
    content: (
      <p>
        日常使いに適した軽量なキャンバストートバッグです。内側に小物を整理できるポケットを備えています。
      </p>
    ),
  },
  {
    id: "specification",
    title: "サイズ・素材",
    content: (
      <dl className="grid grid-cols-[6rem_1fr] gap-x-4 gap-y-2">
        <dt>サイズ</dt>
        <dd>幅36 × 高さ32 × マチ12cm</dd>
        <dt>素材</dt>
        <dd>綿100%</dd>
        <dt>重さ</dt>
        <dd>約380g</dd>
      </dl>
    ),
  },
  {
    id: "shipping",
    title: "配送・返品",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>ご注文から2〜4営業日で発送します。</li>
        <li>5,000円以上のご注文で送料無料です。</li>
        <li>未使用の商品は到着後7日以内に返品できます。</li>
      </ul>
    ),
  },
];

export function ProductAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="single"
      defaultOpenIds={["description"]}
      variant="plus-minus"
      {...props}
    />
  );
}
