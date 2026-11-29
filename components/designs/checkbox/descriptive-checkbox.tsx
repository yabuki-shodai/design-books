"use client";

/**
 * 説明付きチェックボックス
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const DescriptiveCheckbox = () => {
  return (
    <label className="flex w-full items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600" />
      <div className="space-y-1">
        <p className="text-sm font-medium text-gray-900">メールでお知らせを受け取る</p>
        <p className="text-xs leading-5 text-gray-500">
          新機能の追加やメンテナンス情報を月に数回お送りします。
        </p>
      </div>
    </label>
  );
};

export { DescriptiveCheckbox };
export { DescriptiveCheckbox as Example };
