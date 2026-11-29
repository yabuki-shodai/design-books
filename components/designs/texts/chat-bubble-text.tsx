"use client";

import { type ReactNode } from "react";

/**
 * チャット本文テキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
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

export { ChatBubbleText };
export { ChatBubbleTextPreview as Example };
