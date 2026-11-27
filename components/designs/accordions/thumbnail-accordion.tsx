import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "room-a",
    title: "会議室A",
    description: "4〜6名 / モニターあり",
    image: { src: "/carousels/office-1.svg", alt: "会議室Aのイメージ" },
    content: "オンライン会議に対応したマイクとモニターを備えています。利用時間は9:00〜18:00です。",
  },
  {
    id: "room-b",
    title: "会議室B",
    description: "8〜12名 / ホワイトボードあり",
    image: { src: "/carousels/office-2.svg", alt: "会議室Bのイメージ" },
    content: "研修や打ち合わせに適した部屋です。机の配置を変更できます。",
  },
  {
    id: "lounge",
    title: "ラウンジ",
    description: "共用スペース / 予約不要",
    image: { src: "/carousels/office-3.svg", alt: "ラウンジのイメージ" },
    content: "休憩や短時間の打ち合わせにご利用いただけます。飲食の持ち込みが可能です。",
  },
];

export function ThumbnailAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="single"
      defaultOpenIds={["room-a"]}
      variant="card"
      {...props}
    />
  );
}
