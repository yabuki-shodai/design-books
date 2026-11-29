"use client";

/**
 * 青リング入力欄
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const BlueRingInput = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <label className="flex flex-col gap-2 text-sm text-gray-700">
        氏名
        <input
          type="text"
          placeholder="山田 太郎"
          className="h-11 rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </label>
    </div>
  );
};

export { BlueRingInput };
export { BlueRingInput as Example };
