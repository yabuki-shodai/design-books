"use client";

import { useState, type ReactNode } from "react";

/**
 * LINE風チャットリスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type Message = {
  id: number;
  sender: "other" | "me";
  text: string;
  time: string;
  name?: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    sender: "other",
    name: "予約サポート",
    text: "こんにちは。明日のご予約について確認のご連絡です。",
    time: "10:02",
  },
  {
    id: 2,
    sender: "other",
    name: "予約サポート",
    text: "ご来店時間は14:00で承っています。変更があればこのままご返信ください。",
    time: "10:03",
  },
  {
    id: 3,
    sender: "me",
    text: "ありがとうございます。14:00で問題ありません。",
    time: "10:08",
  },
  {
    id: 4,
    sender: "other",
    name: "予約サポート",
    text: "承知しました。当日はお気をつけてお越しください。",
    time: "10:09",
  },
];

const formatCurrentTime = () => {
  return new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
};

type ChatNameTextProps = {
  children: ReactNode;
};

const ChatNameText = ({ children }: ChatNameTextProps) => {
  return <p className="text-xs font-medium text-gray-500">{children}</p>;
};

type ChatBubbleTextProps = {
  children: ReactNode;
  tone?: "incoming" | "outgoing";
};

const ChatBubbleText = ({ children, tone = "incoming" }: ChatBubbleTextProps) => {
  return (
    <p
      className={
        tone === "outgoing" ? "text-sm leading-6 text-gray-900" : "text-sm leading-6 text-gray-800"
      }
    >
      {children}
    </p>
  );
};

type ChatTimeTextProps = {
  children: ReactNode;
};

const ChatTimeText = ({ children }: ChatTimeTextProps) => {
  return <span className="text-[11px] leading-none text-gray-400">{children}</span>;
};

const LineChatList = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const handleSend = () => {
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) {
      return;
    }
    setMessages((current) => [
      ...current,
      {
        id: current.length + 1,
        sender: "me",
        text: trimmedValue,
        time: formatCurrentTime(),
      },
    ]);
    setInputValue("");
  };
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-[#e8f3e8]">
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-700">
            予
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">予約サポート</p>
            <p className="text-xs text-gray-500">通常1時間以内に返信</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onAction?.("詳細")}
          className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-600"
        >
          詳細
        </button>
      </div>

      <div className="space-y-4 px-4 py-5">
        <div className="flex justify-center">
          <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] text-gray-500">
            2026年3月29日
          </span>
        </div>

        {messages.map((message) =>
          message.sender === "other" ? (
            <div key={message.id} className="flex items-end gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-semibold text-green-700">
                予
              </div>
              <div className="max-w-[78%]">
                <ChatNameText>{message.name}</ChatNameText>
                <div className="mt-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
                  <ChatBubbleText>{message.text}</ChatBubbleText>
                </div>
              </div>
              <ChatTimeText>{message.time}</ChatTimeText>
            </div>
          ) : (
            <div key={message.id} className="flex items-end justify-end gap-2">
              <ChatTimeText>{message.time}</ChatTimeText>
              <div className="max-w-[78%] rounded-2xl rounded-br-md bg-[#b7f36b] px-4 py-3">
                <ChatBubbleText tone="outgoing">{message.text}</ChatBubbleText>
              </div>
            </div>
          ),
        )}
      </div>

      <div className="border-t border-gray-200 bg-white px-4 py-3">
        <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-gray-50 px-4 py-2">
          <span className="text-sm text-gray-400">＋</span>
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleSend();
              }
            }}
            placeholder="メッセージを入力"
            className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />
          <button
            type="button"
            onClick={handleSend}
            className="rounded-full bg-green-500 px-4 py-1.5 text-xs font-medium text-white"
          >
            送信
          </button>
        </div>
      </div>
    </div>
  );
};

export { LineChatList };
export { LineChatList as Example };
