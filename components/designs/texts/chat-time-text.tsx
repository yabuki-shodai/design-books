"use client";

import { type ReactNode } from "react";

/**
 * チャット時刻テキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type ChatTimeTextProps = {
  children: ReactNode;
};

const ChatTimeText = ({ children }: ChatTimeTextProps) => {
  return <span className="text-[11px] leading-none text-gray-400">{children}</span>;
};

const ChatTimeTextPreview = () => <ChatTimeText>12:30</ChatTimeText>;

export { ChatTimeText };
export { ChatTimeTextPreview as Example };
