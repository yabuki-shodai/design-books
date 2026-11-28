import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "delivery",
    title: "配達完了",
    description: "11月27日 14:20",
    content: "ご指定の住所へ商品をお届けしました。",
  },
  {
    id: "shipping",
    title: "発送済み",
    description: "11月26日 16:00",
    content: "配送センターから発送しました。配送番号はお知らせメールに記載されています。",
  },
  {
    id: "accepted",
    title: "注文受付",
    description: "11月25日 10:00",
    content: "ご注文とお支払いを確認しました。",
  },
];

export function TimelineAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["delivery"]}
      variant="timeline"
      {...props}
    />
  );
}
