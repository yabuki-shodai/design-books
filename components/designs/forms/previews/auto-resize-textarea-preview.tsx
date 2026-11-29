"use client";
import { AutoResizeTextarea } from "../fields/auto-resize-textarea";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { text } from "../form-rules";
export function AutoResizeTextareaPreview() {
  const form = useLocalForm(z.object({ value: text("作業メモ", 2000) }));
  return (
    <FormFrame form={form} title="自動伸縮テキストエリア" submitLabel="入力内容を確認">
      <AutoResizeTextarea
        {...form.field("value")}
        label="作業メモ"
        required
        placeholder="行を増やすと高さが変わります。"
      />
    </FormFrame>
  );
}
export function AutoResizeTextareaThumbnail() {
  return (
    <FormThumbnail
      sample="auto-resize-textarea"
      title="自動伸縮テキストエリア"
      fields={["作業メモ"]}
      kind="input"
      layout="stack"
    />
  );
}
