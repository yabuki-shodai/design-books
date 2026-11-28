import type { ReactNode } from "react";

type ChatBubbleTextProps = {
  children: ReactNode;
  tone?: "incoming" | "outgoing";
};

export const ChatBubbleText = ({ children, tone = "incoming" }: ChatBubbleTextProps) => {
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
