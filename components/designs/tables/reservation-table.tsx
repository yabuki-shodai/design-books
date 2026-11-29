"use client";

/**
 * 予約テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const rows = [
  { name: "山田 太郎", date: "03/31", time: "14:00", guests: "2名", status: "来店予定" },
  { name: "佐藤 花子", date: "04/01", time: "11:00", guests: "1名", status: "確認待ち" },
  { name: "高橋 健", date: "04/01", time: "16:00", guests: "4名", status: "来店済み" },
] as const;

const ReservationTable = () => {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-[40rem] text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">予約者</th>
            <th className="px-4 py-3 font-medium">日付</th>
            <th className="px-4 py-3 font-medium">時間</th>
            <th className="px-4 py-3 font-medium">人数</th>
            <th className="px-4 py-3 font-medium">来店状況</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.name}-${row.date}-${row.time}`} className="border-t border-gray-100">
              <td className="px-4 py-3 text-gray-900">{row.name}</td>
              <td className="px-4 py-3">{row.date}</td>
              <td className="px-4 py-3">{row.time}</td>
              <td className="px-4 py-3">{row.guests}</td>
              <td className="px-4 py-3">{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export { ReservationTable };
export { ReservationTable as Example };
