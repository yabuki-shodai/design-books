"use client";

/**
 * 背景フォーカス入力欄
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const BackgroundFocusInput = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <label className="flex flex-col gap-2 text-sm text-gray-700">
        会社名
        <input
          type="text"
          placeholder="株式会社サンプル"
          className="h-11 rounded-lg border border-gray-300 bg-gray-50 px-3 text-sm text-gray-900 outline-none transition focus:border-gray-400 focus:bg-blue-50"
        />
      </label>
    </div>
  );
};

export { BackgroundFocusInput };
export { BackgroundFocusInput as Example };
