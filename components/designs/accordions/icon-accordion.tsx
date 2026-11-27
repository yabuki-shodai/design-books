import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";
import { UserRound, Bell, Shield } from "lucide-react";

const defaultItems: AccordionItem[] = [
  {
    id: "profile",
    title: "プロフィール",
    icon: <UserRound />,
    content: "公開する名前とプロフィール情報を管理します。",
  },
  {
    id: "notification",
    title: "通知",
    icon: <Bell />,
    content: "メールやアプリ内で受け取る通知を設定します。",
  },
  {
    id: "security",
    title: "セキュリティ",
    icon: <Shield />,
    content: "パスワードと認証方法を管理します。",
  },
];

export function IconAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="single"
      defaultOpenIds={["profile"]}
      variant="card"
      {...props}
    />
  );
}
