import type { ReactNode } from "react";

type ChatTimeTextProps = {
  children: ReactNode;
};

export const ChatTimeText = ({ children }: ChatTimeTextProps) => {
  return <span className="text-[11px] leading-none text-gray-400">{children}</span>;
};
