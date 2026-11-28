import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "account",
    title: "アカウント",
    content: (
      <NativeAccordion
        mode="multiple"
        variant="borderless"
        items={[
          {
            id: "profile",
            title: "プロフィール",
            content: "お名前、表示名、自己紹介を変更できます。",
          },
          {
            id: "security",
            title: "セキュリティ",
            content: (
              <NativeAccordion
                variant="filled"
                items={[
                  {
                    id: "password",
                    title: "パスワード",
                    content: "8文字以上で、大文字・小文字・数字・記号を含めて設定してください。",
                  },
                  {
                    id: "two-factor",
                    title: "二段階認証",
                    content: "認証アプリを使ってログイン時の本人確認を追加できます。",
                  },
                ]}
              />
            ),
          },
        ]}
      />
    ),
  },
  {
    id: "workspace",
    title: "ワークスペース",
    content: "メンバーの招待と権限は、管理者が変更できます。",
  },
];

export function NestedAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["account"]}
      variant="card"
      {...props}
    />
  );
}
