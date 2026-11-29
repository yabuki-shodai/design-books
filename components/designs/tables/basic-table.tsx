"use client";

/**
 * 基本テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const rows = [
  { name: "山田 花子", department: "営業部", updatedAt: "2026/03/29" },
  { name: "佐藤 健", department: "開発部", updatedAt: "2026/03/28" },
  { name: "鈴木 美咲", department: "カスタマーサポート", updatedAt: "2026/03/27" },
] as const;

const BasicTable = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">氏名</th>
            <th className="px-4 py-3 font-medium">部署</th>
            <th className="px-4 py-3 font-medium">更新日</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-gray-100">
              <td className="px-4 py-3 text-gray-900">{row.name}</td>
              <td className="px-4 py-3">{row.department}</td>
              <td className="px-4 py-3">{row.updatedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export { BasicTable };
export { BasicTable as Example };
