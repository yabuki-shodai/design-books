import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

const defaultItems: AccordionItem[] = [
  {
    id: "notification",
    title: "通知設定",
    content: (
      <fieldset className="space-y-3">
        <legend className="sr-only">受け取る通知</legend>
        <label className="flex items-center justify-between gap-4">
          メール通知
          <input
            type="checkbox"
            defaultChecked
            aria-label="メール通知"
            className="size-4 accent-neutral-900"
          />
        </label>
        <label className="flex items-center justify-between gap-4">
          更新のお知らせ
          <input
            type="checkbox"
            aria-label="更新のお知らせ"
            className="size-4 accent-neutral-900"
          />
        </label>
      </fieldset>
    ),
  },
  {
    id: "display",
    title: "表示設定",
    content: (
      <label className="flex flex-wrap items-center justify-between gap-3">
        表示件数
        <select
          aria-label="一覧の表示件数"
          defaultValue="20"
          className="rounded border border-neutral-300 bg-white px-3 py-2"
        >
          <option>10</option>
          <option>20</option>
          <option>50</option>
        </select>
      </label>
    ),
  },
  {
    id: "privacy",
    title: "プライバシー",
    content: (
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1 size-4 accent-neutral-900" />
        プロフィールをチーム外に公開する
      </label>
    ),
  },
];

export function SettingsAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["notification"]}
      variant="filled"
      {...props}
    />
  );
}
