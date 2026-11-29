"use client";
import { Textarea } from "../fields/textarea";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { text } from "../form-rules";
export function TextareaPreview() {
  const form = useLocalForm(z.object({ value: text("お問い合わせ内容", 2000) }));
  return (
    <FormFrame form={form} title="複数行入力" submitLabel="入力内容を確認">
      <Textarea
        {...form.field("value")}
        label="お問い合わせ内容"
        required
        placeholder="ご相談内容をご記入ください。"
      />
    </FormFrame>
  );
}
export function TextareaThumbnail() {
  return (
    <FormThumbnail
      sample="textarea"
      title="複数行入力"
      fields={["お問い合わせ内容"]}
      kind="input"
      layout="stack"
    />
  );
}
