import type { Metadata } from "next";
import { Header } from "@/components/commons/header/header";
import { Footer } from "@/components/commons/footer";

export const metadata: Metadata = {
  title: "このサイトについて | デザイン帳",
  description: "デザイン帳の概要、利用方法、使用技術、ソースコードについて紹介します。",
};

const features = [
  ["UIデザインの閲覧", "カテゴリごとに整理されたデザインを確認できます。"],
  ["インタラクティブプレビュー", "実際にUIを操作し、動作やアニメーションを確認できます。"],
  ["レスポンシブ表示", "PC、タブレット、スマートフォンの画面幅を切り替えて確認できます。"],
  ["ソースコードの閲覧", "各デザインの実装コードをGitHubで確認できます。"],
  [
    "ページテンプレートの閲覧",
    "WebサイトやWebアプリケーションのページ全体のデザインを確認できます。",
  ],
];

const externalLinkClass =
  "rounded-sm text-neutral-900 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="w-full flex-1 bg-white px-6 pb-16 pt-28 text-neutral-900 sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-208">
          <h1 className="mb-8 text-2xl font-semibold tracking-tight sm:mb-10 sm:text-3xl">
            このサイトについて
          </h1>

          <div className="space-y-8 text-base leading-8 text-neutral-700 sm:space-y-10">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="mb-3 text-lg font-semibold text-neutral-900">
                デザイン帳とは
              </h2>
              <div className="space-y-3">
                <p>
                  デザイン帳は、WebサイトやWebアプリケーションの制作に役立つデザインサンプルをまとめたサイトです。
                </p>
                <p>
                  ボタン、フォーム、カード、ヘッダー、背景、アニメーションなど、さまざまなUIデザインを閲覧できます。
                </p>
                <p>
                  デザインの検討や実装時の参考として利用できるよう、プレビューとソースコードを提供しています。
                </p>
              </div>
            </section>

            <section
              aria-labelledby="features-heading"
              className="border-t border-neutral-200 pt-8 sm:pt-10"
            >
              <h2 id="features-heading" className="mb-4 text-lg font-semibold text-neutral-900">
                できること
              </h2>
              <dl className="space-y-4">
                {features.map(([title, description]) => (
                  <div key={title}>
                    <dt className="font-medium text-neutral-900">{title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              aria-labelledby="usage-heading"
              className="border-t border-neutral-200 pt-8 sm:pt-10"
            >
              <h2 id="usage-heading" className="mb-3 text-lg font-semibold text-neutral-900">
                利用方法
              </h2>
              <ol className="list-decimal space-y-1 pl-6 marker:text-neutral-500">
                <li>閲覧したいカテゴリを選択する。</li>
                <li>気になるデザインを選択する。</li>
                <li>プレビューで表示や動作を確認する。</li>
                <li>GitHubでソースコードを確認する。</li>
              </ol>
            </section>

            <section
              aria-labelledby="technologies-heading"
              className="border-t border-neutral-200 pt-8 sm:pt-10"
            >
              <h2 id="technologies-heading" className="mb-4 text-lg font-semibold text-neutral-900">
                使用技術
              </h2>
              <ul className="flex flex-wrap gap-2 text-sm leading-6">
                {["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide React"].map(
                  (technology) => (
                    <li key={technology} className="rounded bg-neutral-100 px-3 py-1">
                      {technology}
                    </li>
                  ),
                )}
              </ul>
            </section>

            <section
              aria-labelledby="source-heading"
              className="border-t border-neutral-200 pt-8 sm:pt-10"
            >
              <h2 id="source-heading" className="mb-3 text-lg font-semibold text-neutral-900">
                ソースコード・利用条件
              </h2>
              <p>デザイン帳のソースコードはGitHubで公開しています。</p>
              <p className="mt-2 break-words">
                <a
                  href="https://github.com/yabuki-shodai/design-books"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={externalLinkClass}
                >
                  GitHub：yabuki-shodai/design-books
                  <span className="sr-only">（新しいタブで開きます）</span>
                </a>
              </p>
              <p className="mt-4">
                ソースコードは
                <a
                  href="https://github.com/yabuki-shodai/design-books/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={externalLinkClass}
                >
                  MIT License
                  <span className="sr-only">（新しいタブで開きます）</span>
                </a>
                で公開しています。利用条件の詳細はLICENSEファイルをご確認ください。
                画像などの外部素材は、各配布元の利用条件をご確認ください。
              </p>
            </section>

            <section
              aria-labelledby="developer-heading"
              className="border-t border-neutral-200 pt-8 sm:pt-10"
            >
              <h2 id="developer-heading" className="mb-3 text-lg font-semibold text-neutral-900">
                開発者
              </h2>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/yabuki-shodai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={externalLinkClass}
                  >
                    GitHub：yabuki-shodai
                    <span className="sr-only">（新しいタブで開きます）</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://sdi-blog.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={externalLinkClass}
                  >
                    開発者サイト：sdi-blog.com
                    <span className="sr-only">（新しいタブで開きます）</span>
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
