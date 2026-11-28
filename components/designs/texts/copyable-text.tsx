import { CopyFeedback } from "../feedback/copy-feedback";
export function CopyableText({ text, className }: { text: string; className?: string }) {
  return <CopyFeedback value={text} className={className} />;
}
