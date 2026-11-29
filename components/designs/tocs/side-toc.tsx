"use client";

/**
 * サイド目次
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const sideItems = [
  "基本情報",
  "お支払い方法",
  "配送について",
  "返品・交換",
  "お問い合わせ",
] as const;

const SideToc = () => {
  return (
    <aside className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-sm font-medium text-gray-900">このページの内容</p>

      <div className="mt-4 border-l border-gray-200">
        {sideItems.map((item) => {
          const isActive = item === "お支払い方法";
          return (
            <a
              key={item}
              href="#"
              className={`block border-l-2 px-4 py-2 text-sm transition ${
                isActive
                  ? "border-blue-600 bg-blue-50 font-medium text-blue-700"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {item}
            </a>
          );
        })}
      </div>
    </aside>
  );
};

export { SideToc };
export { SideToc as Example };
