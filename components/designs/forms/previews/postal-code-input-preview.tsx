"use client";
import { PostalCodeInput } from "../fields/postal-code-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { postal } from "../form-rules";
export function PostalCodeInputPreview() {
  const form = useLocalForm(z.object({ value: postal }));
  return (
    <FormFrame form={form} title="郵便番号入力" submitLabel="入力内容を確認">
      <PostalCodeInput {...form.field("value")} label="郵便番号" required />
    </FormFrame>
  );
}
export function PostalCodeInputThumbnail() {
  return (
    <FormThumbnail
      sample="postal-code-input"
      title="郵便番号入力"
      fields={["郵便番号"]}
      kind="input"
      layout="stack"
    />
  );
}
