"use client";

/**
 * チャットメッセージリスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const messages = [
  {
    name: "サポート窓口",
    preview: "ご予約日の変更は、マイページからお手続きいただけます。",
    time: "10:24",
    unread: true,
  },
  {
    name: "山田 花子",
    preview: "確認ありがとうございます。来週水曜日で問題ありません。",
    time: "昨日",
    unread: false,
  },
  {
    name: "予約担当",
    preview: "当日のご来店が難しい場合は、前日までキャンセル可能です。",
    time: "03/27",
    unread: false,
  },
] as const;

const ChatMessageList = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      {messages.map((message, index) => (
        <div
          key={`${message.name}-${message.time}`}
          className={`flex items-start gap-4 px-5 py-4 ${index === 0 ? "" : "border-t border-gray-100"}`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-600">
            {message.name.slice(0, 2)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-gray-900">{message.name}</p>
              <div className="flex items-center gap-2">
                {message.unread ? <span className="h-2 w-2 rounded-full bg-blue-500" /> : null}
                <span className="text-xs text-gray-500">{message.time}</span>
              </div>
            </div>

            <p className="mt-1 line-clamp-2 text-sm leading-6 text-gray-600">{message.preview}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export { ChatMessageList };
export { ChatMessageList as Example };
