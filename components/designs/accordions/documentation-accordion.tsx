import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";
import { BookOpen } from "lucide-react";

const defaultItems: AccordionItem[] = [
  {
    id: "install",
    title: "インストール",
    icon: <BookOpen />,
    content: (
      <div className="space-y-3">
        <p>パッケージを追加し、開発サーバーを起動します。</p>
        <pre className="overflow-x-auto rounded-lg bg-neutral-950 p-4 text-xs text-neutral-100">
          <code>{"pnpm install\npnpm dev"}</code>
        </pre>
      </div>
    ),
  },
  {
    id: "config",
    title: "環境変数",
    content: (
      <dl className="space-y-3">
        <div>
          <dt className="font-mono text-xs">NEXT_PUBLIC_SITE_URL</dt>
          <dd>公開サイトのURLを指定します。</dd>
        </div>
        <div>
          <dt className="font-mono text-xs">API_BASE_URL</dt>
          <dd>APIサーバーのURLを指定します。</dd>
        </div>
      </dl>
    ),
  },
  {
    id: "deploy",
    title: "公開手順",
    content: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>環境変数を設定します。</li>
        <li>ビルドを実行します。</li>
        <li>生成されたアプリケーションを公開します。</li>
      </ol>
    ),
  },
];

export function DocumentationAccordion({ items = defaultItems, ...props }: AccordionProps = {}) {
  return (
    <NativeAccordion
      items={items}
      mode="multiple"
      defaultOpenIds={["install"]}
      variant="borderless"
      {...props}
    />
  );
}
