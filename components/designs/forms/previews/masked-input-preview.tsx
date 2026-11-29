"use client";
import { MaskedInput } from "../fields/masked-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function MaskedInputPreview() {
  const form = useLocalForm(
    z.object({
      value: z.string().regex(/^\d{4}-\d{4}$/, "会員番号は8桁の数字で入力してください。"),
    }),
  );
  return (
    <FormFrame form={form} title="形式を整える入力" submitLabel="入力内容を確認">
      <MaskedInput {...form.field("value")} label="会員番号" required mask="0000-0000" />
    </FormFrame>
  );
}
export function MaskedInputThumbnail() {
  return (
    <FormThumbnail
      sample="masked-input"
      title="形式を整える入力"
      fields={["会員番号"]}
      kind="input"
      layout="stack"
    />
  );
}
