"use client";

/**
 * 番号付き目次
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const chapters = [
  {
    number: "01",
    title: "アカウント作成",
    description: "登録に必要な情報と流れを案内します。",
  },
  {
    number: "02",
    title: "初期設定",
    description: "公開前に確認しておきたい設定項目です。",
  },
  {
    number: "03",
    title: "運用開始",
    description: "公開後の更新方法や確認ポイントをまとめています。",
  },
] as const;

const NumberedToc = () => {
  return (
    <nav className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm font-medium text-gray-900">目次</p>

      <div className="mt-4 space-y-3">
        {chapters.map((chapter) => (
          <a
            key={chapter.number}
            href="#"
            className="flex items-start gap-4 rounded-lg border border-gray-100 px-4 py-3 transition hover:bg-gray-50"
          >
            <span className="text-sm font-semibold text-gray-400">{chapter.number}</span>
            <span className="flex-1">
              <span className="block text-sm font-medium text-gray-900">{chapter.title}</span>
              <span className="mt-1 block text-sm leading-6 text-gray-500">
                {chapter.description}
              </span>
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export { NumberedToc };
export { NumberedToc as Example };
