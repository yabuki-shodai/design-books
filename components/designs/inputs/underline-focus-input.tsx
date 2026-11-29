"use client";

/**
 * 下線フォーカス入力欄
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const UnderlineFocusInput = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <label className="flex flex-col gap-2 text-sm text-gray-700">
        URL
        <input
          type="url"
          placeholder="https://example.com"
          className="h-11 border-b-2 border-gray-300 bg-transparent px-1 text-sm text-gray-900 outline-none transition focus:border-blue-500"
        />
      </label>
    </div>
  );
};

export { UnderlineFocusInput };
export { UnderlineFocusInput as Example };
