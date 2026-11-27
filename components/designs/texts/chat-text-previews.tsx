import { ChatBubbleText } from "./chat-bubble-text";
import { ChatNameText } from "./chat-name-text";
import { ChatTimeText } from "./chat-time-text";

export const ChatBubbleTextPreview = () => (
  <ChatBubbleText>こんにちは。ご予約についてご案内します。</ChatBubbleText>
);

export const ChatNameTextPreview = () => <ChatNameText>サポート担当</ChatNameText>;

export const ChatTimeTextPreview = () => <ChatTimeText>12:30</ChatTimeText>;
