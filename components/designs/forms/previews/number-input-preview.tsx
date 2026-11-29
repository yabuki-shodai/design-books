"use client";
import { NumberInput } from "../fields/number-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function NumberInputPreview() {
  const form = useLocalForm(
    z.object({
      value: z.coerce
        .number()
        .int("整数で入力してください。")
        .min(1, "1名以上で入力してください。")
        .max(20, "20名以下で入力してください。"),
    }),
  );
  return (
    <FormFrame form={form} title="数値入力" submitLabel="入力内容を確認">
      <NumberInput
        {...form.field("value")}
        label="参加人数"
        required
        min={1}
        max={20}
        step={1}
        suffix="名"
      />
    </FormFrame>
  );
}
export function NumberInputThumbnail() {
  return (
    <FormThumbnail
      sample="number-input"
      title="数値入力"
      fields={["参加人数"]}
      kind="input"
      layout="stack"
    />
  );
}
