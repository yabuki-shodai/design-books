import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "work",
    title: "ワークスペース",
    image: { src: "/carousels/office-1.svg", alt: "ワークスペースのイメージ" },
    content: "個人作業に集中できるデスクと電源を備えています。平日9:00〜20:00に利用できます。",
  },
  {
    id: "meeting",
    title: "ミーティングルーム",
    image: { src: "/carousels/office-2.svg", alt: "ミーティングルームのイメージ" },
    content: "少人数の打ち合わせに適した個室です。モニターとホワイトボードをご利用いただけます。",
  },
  {
    id: "lounge",
    title: "ラウンジ",
    image: { src: "/carousels/office-3.svg", alt: "ラウンジのイメージ" },
    content: "休憩や交流に利用できる共用スペースです。飲食の持ち込みができます。",
  },
];

export function ImageAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="single"
      defaultOpenIds={["work"]}
      variant="image"
      {...props}
    />
  );
}
