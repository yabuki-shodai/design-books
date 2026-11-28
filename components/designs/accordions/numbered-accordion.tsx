import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "create",
    title: "アカウントを作成",
    icon: <span className="text-2xl font-normal tabular-nums">01</span>,
    content: "メールアドレスとパスワードを入力し、アカウントを登録します。",
  },
  {
    id: "team",
    title: "チームを招待",
    icon: <span className="text-2xl font-normal tabular-nums">02</span>,
    content: "チームで利用するメンバーを招待し、必要な権限を設定します。",
  },
  {
    id: "project",
    title: "最初のプロジェクトを作成",
    icon: <span className="text-2xl font-normal tabular-nums">03</span>,
    content: "プロジェクト名を入力し、担当者と期限を設定してください。",
  },
];

export function NumberedAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="single"
      defaultOpenIds={["create"]}
      variant="borderless"
      {...props}
    />
  );
}
