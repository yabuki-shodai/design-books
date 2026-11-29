"use client";

import { type ReactNode } from "react";

/**
 * chat-text-previews.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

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

const ChatBubbleTextPreview = () => (
  <ChatBubbleText>こんにちは。ご予約についてご案内します。</ChatBubbleText>
);

type ChatNameTextProps = {
  children: ReactNode;
};

const ChatNameText = ({ children }: ChatNameTextProps) => {
  return <p className="text-xs font-medium text-gray-500">{children}</p>;
};

const ChatNameTextPreview = () => <ChatNameText>サポート担当</ChatNameText>;

type ChatTimeTextProps = {
  children: ReactNode;
};

const ChatTimeText = ({ children }: ChatTimeTextProps) => {
  return <span className="text-[11px] leading-none text-gray-400">{children}</span>;
};

const ChatTimeTextPreview = () => <ChatTimeText>12:30</ChatTimeText>;

export { ChatBubbleTextPreview };
export { ChatNameTextPreview };
export { ChatTimeTextPreview };
