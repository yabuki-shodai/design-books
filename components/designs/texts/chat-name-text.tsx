"use client";

import { type ReactNode } from "react";

/**
 * チャット名テキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type ChatNameTextProps = {
  children: ReactNode;
};

const ChatNameText = ({ children }: ChatNameTextProps) => {
  return <p className="text-xs font-medium text-gray-500">{children}</p>;
};

const ChatNameTextPreview = () => <ChatNameText>サポート担当</ChatNameText>;

export { ChatNameText };
export { ChatNameTextPreview as Example };
