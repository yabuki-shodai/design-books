"use client";

/**
 * LINE風メッセージリスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const conversations = [
  {
    name: "予約サポート",
    message: "明日のご来店時間は14:00で承っています。",
    time: "10:24",
    unreadCount: 2,
    avatarLabel: "予",
  },
  {
    name: "山田 花子",
    message: "ありがとうございます。よろしくお願いします。",
    time: "昨日",
    unreadCount: 0,
    avatarLabel: "山",
  },
  {
    name: "店舗からのお知らせ",
    message: "4月3日は営業時間を18時までに変更します。",
    time: "03/27",
    unreadCount: 1,
    avatarLabel: "店",
  },
  {
    name: "予約確認",
    message: "ご予約前日に確認メッセージをお送りします。",
    time: "03/25",
    unreadCount: 0,
    avatarLabel: "確",
  },
] as const;

const LineMessageList = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      {conversations.map((conversation, index) => (
        <div
          key={`${conversation.name}-${conversation.time}`}
          className={`flex items-center gap-4 px-5 py-4 ${index === 0 ? "" : "border-t border-gray-100"}`}
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-700">
            {conversation.avatarLabel}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-4">
              <p className="truncate text-sm font-medium text-gray-900">{conversation.name}</p>
              <span className="shrink-0 text-xs text-gray-500">{conversation.time}</span>
            </div>

            <div className="mt-1 flex items-center justify-between gap-4">
              <p className="truncate text-sm text-gray-500">{conversation.message}</p>

              {conversation.unreadCount > 0 ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-green-500 px-1.5 text-[11px] font-medium text-white">
                  {conversation.unreadCount}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export { LineMessageList };
export { LineMessageList as Example };
