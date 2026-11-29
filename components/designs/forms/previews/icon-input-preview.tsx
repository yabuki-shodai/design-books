"use client";
import { IconInput } from "../fields/icon-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { text } from "../form-rules";
export function IconInputPreview() {
  const form = useLocalForm(z.object({ value: text("キーワード") }));
  return (
    <FormFrame form={form} title="アイコン付き入力" submitLabel="入力内容を確認">
      <IconInput
        {...form.field("value")}
        label="キーワード"
        required
        placeholder="商品名・商品コード"
      />
    </FormFrame>
  );
}
export function IconInputThumbnail() {
  return (
    <FormThumbnail
      sample="icon-input"
      title="アイコン付き入力"
      fields={["キーワード"]}
      kind="input"
      layout="underline"
    />
  );
}
