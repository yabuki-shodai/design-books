"use client";

/**
 * ラベル強調入力欄
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const LabelHighlightInput = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <label className="group flex flex-col gap-2 text-sm">
        <span className="text-gray-700 transition group-focus-within:text-green-600">電話番号</span>
        <input
          type="tel"
          placeholder="090-1234-5678"
          className="h-11 rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-green-500"
        />
      </label>
    </div>
  );
};

export { LabelHighlightInput };
export { LabelHighlightInput as Example };
