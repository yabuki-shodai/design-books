"use client";

/**
 * 記事目次
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const sections = [
  {
    title: "サービス概要",
    children: ["できること", "対象となる業種"],
  },
  {
    title: "導入の流れ",
    children: ["申し込み", "初期設定", "公開まで"],
  },
  {
    title: "料金プラン",
    children: ["月額料金", "オプション"],
  },
  {
    title: "よくある質問",
    children: ["支払い方法", "解約について"],
  },
] as const;

const ArticleToc = () => {
  return (
    <nav className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm font-medium text-gray-900">この記事の目次</p>

      <div className="mt-4 space-y-4">
        {sections.map((section, index) => (
          <div key={section.title} className="space-y-2">
            <a href="#" className="block text-sm font-medium text-gray-900 hover:text-blue-600">
              {index + 1}. {section.title}
            </a>
            <div className="space-y-1 pl-5">
              {section.children.map((child) => (
                <a key={child} href="#" className="block text-sm text-gray-500 hover:text-blue-600">
                  {child}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
};

export { ArticleToc };
export { ArticleToc as Example };
