"use client";

/**
 * 上下2段フッター
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const TwoRowFooter = () => {
  return (
    <footer className="w-full border border-gray-200 bg-white px-5 py-4 shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3">
        <div>
          <p className="text-sm font-bold text-gray-900">SDIBlog</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <a href="#" className="transition hover:text-green-600">
            利用規約
          </a>
          <a href="#" className="transition hover:text-green-600">
            サポート
          </a>
        </div>
      </div>
      <div className="mt-3 gap-4 text-xs text-gray-500">
        <p>&copy; 2026 SDIBlog</p>
      </div>
    </footer>
  );
};

export { TwoRowFooter };
export { TwoRowFooter as Example };
