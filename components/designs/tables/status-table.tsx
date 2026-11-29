"use client";

/**
 * ステータステーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const rows = [
  { id: "A-1024", name: "申込受付", status: "受付中" },
  { id: "A-1025", name: "書類確認", status: "確認中" },
  { id: "A-1026", name: "利用開始", status: "完了" },
] as const;

const getStatusClassName = (status: string) => {
  if (status === "完了") return "bg-green-50 text-green-700";
  if (status === "確認中") return "bg-amber-50 text-amber-700";
  return "bg-blue-50 text-blue-700";
};

const StatusTable = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">受付番号</th>
            <th className="px-4 py-3 font-medium">内容</th>
            <th className="px-4 py-3 font-medium">状態</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-gray-100">
              <td className="px-4 py-3 text-gray-900">{row.id}</td>
              <td className="px-4 py-3">{row.name}</td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs ${getStatusClassName(row.status)}`}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export { StatusTable };
export { StatusTable as Example };
