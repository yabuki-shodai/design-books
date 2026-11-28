import { NeonText } from "../neon-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function NeonTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <NeonText>OPEN LATE</NeonText>
      </div>
    </TextPreviewFrame>
  );
}
