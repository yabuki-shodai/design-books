import type { ReactNode } from "react";

type ChatNameTextProps = {
  children: ReactNode;
};

export const ChatNameText = ({ children }: ChatNameTextProps) => {
  return <p className="text-xs font-medium text-gray-500">{children}</p>;
};
