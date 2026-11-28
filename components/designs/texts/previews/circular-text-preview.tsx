import { CircularText } from "../circular-text";
import { TextPreviewFrame } from "./text-preview-frame";

export function CircularTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="flex justify-center">
        <CircularText text="CRAFTED WITH CARE • 日々を、ていねいに •" />
      </div>
    </TextPreviewFrame>
  );
}
