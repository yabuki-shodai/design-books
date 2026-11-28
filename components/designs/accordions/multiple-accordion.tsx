import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "account",
    title: "アカウントの登録",
    content:
      "メールアドレスとお名前を入力し、確認メールに記載されたリンクから登録を完了してください。",
  },
  {
    id: "billing",
    title: "お支払い方法",
    content:
      "クレジットカードと銀行振込に対応しています。請求情報はアカウント設定から変更できます。",
  },
  {
    id: "cancel",
    title: "プランの解約",
    content:
      "契約期間中はいつでも解約を予約できます。期間終了までは現在のプランをご利用いただけます。",
  },
];

export function MultipleAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["account", "billing"]}
      variant="bordered"
      {...props}
    />
  );
}
