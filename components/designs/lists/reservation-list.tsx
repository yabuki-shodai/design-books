"use client";

/**
 * 予約リスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const reservations = [
  {
    title: "カウンセリング予約",
    date: "2026/04/02",
    time: "14:00",
    people: "2名",
    status: "来店予定",
  },
  {
    title: "商品説明会",
    date: "2026/04/05",
    time: "11:00",
    people: "1名",
    status: "確認待ち",
  },
  {
    title: "来店予約",
    date: "2026/04/08",
    time: "16:30",
    people: "4名",
    status: "予約済み",
  },
] as const;

const getStatusClassName = (status: string) => {
  if (status === "来店予定") return "bg-blue-50 text-blue-700";
  if (status === "確認待ち") return "bg-amber-50 text-amber-700";
  return "bg-green-50 text-green-700";
};

const ReservationList = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      {reservations.map((reservation, index) => (
        <div
          key={`${reservation.title}-${reservation.date}-${reservation.time}`}
          className={`px-5 py-5 ${index === 0 ? "" : "border-t border-gray-100"}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-gray-900">{reservation.title}</p>
              <p className="mt-2 text-sm text-gray-600">
                {reservation.date} {reservation.time} / {reservation.people}
              </p>
            </div>

            <span
              className={`rounded-full px-2.5 py-1 text-xs ${getStatusClassName(reservation.status)}`}
            >
              {reservation.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export { ReservationList };
export { ReservationList as Example };
