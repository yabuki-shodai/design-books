"use client";

/**
 * ブログカード
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const BlogCard = () => {
  return (
    <article className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="h-36 bg-gradient-to-br from-amber-50 via-white to-orange-100" />

      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700">
            デザインノート
          </span>
          <span className="text-xs text-gray-500">6分で読めます</span>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-gray-500">2026年3月30日</p>
          <h3 className="text-base font-semibold leading-6 text-gray-900">
            余白と境界線だけで整える、静かなブログカードの作り方
          </h3>
          <p className="text-sm leading-6 text-gray-600">
            色数を増やしすぎず、本文へ視線を流しやすいカードにするための情報量と余白の置き方を整理しました。
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">
              YK
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Yabuki</p>
              <p className="text-xs text-gray-500">UIメモ</p>
            </div>
          </div>

          <a
            href="#"
            className="inline-flex text-sm font-medium text-blue-600 transition hover:text-blue-700"
          >
            続きを読む
          </a>
        </div>
      </div>
    </article>
  );
};

export { BlogCard };
export { BlogCard as Example };
