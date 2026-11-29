# デザイン帳

React・TypeScript・Tailwind CSSで使えるUIデザイン集です。

## コピーして使う

1. デザインの「GitHub」から、リンク先のソースをコピーします。必要な部品・型・使用例は同じファイルに含まれています。
2. 「CSS」があるデザインは、そのCSSもコピーし、ソースと同じ階層・同じファイル名で保存します。CSSが2つある場合は両方が必要です。デザイン間でCSSファイルを共有しません。
3. 同じファイルの `Example` を表示します。ギャラリーのプレビューも、この使用例を使っています。

```tsx
import { Example } from "./profile-edit-form";

export default function Page() {
  return <Example />;
}
```

バナーも1デザインごとにファイルが分かれており、すべて `Example` で表示できます。

使用例だけでなく、`ProfileEditForm` などの部品も公開しています。実際のデータや処理を渡す場合は、その部品を使います。

```tsx
"use client";

import { ProfileEditForm } from "./profile-edit-form";

export default function Page() {
  return (
    <ProfileEditForm
      onSubmit={async (values) => {
        const response = await fetch("/api/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error("保存に失敗しました");
      }}
    />
  );
}
```

この `/api/profile` は接続例です。利用するアプリのAPIを指定してください。認証・メール登録・送信などは、各部品のコールバックに利用先の処理を渡します。処理を渡していない使用例は、外部への送信を行いません。

## 利用環境

React・TypeScript・Tailwind CSSを前提としています。Next.js、Lucide React、Zodなどを使うファイルは、冒頭のコメントとimportに必要なパッケージを記載しています。このリポジトリでは `pnpm install` で揃います。

サンプル画像・動画は、このGitHubリポジトリの公開アセットURLを参照します。利用先に `public` ディレクトリをコピーする必要はありません。画像などは部品のpropsで差し替えられます。

## 開発と検証

```sh
pnpm dev
pnpm tsc
pnpm lint
pnpm check:designs
node scripts/check-form-catalog.mjs
```

`check:designs` は、公開620件のリンク先と使用例、実装ファイルの独立性、専用CSSの配置とリンク、サンプル素材のパスを検証します。`previews` と `index` はギャラリー用の構成ファイルで、コピー対象の実装からは参照しません。

## ライセンス

ソースコードはMIT Licenseです。詳細は [LICENSE](./LICENSE) を確認してください。
