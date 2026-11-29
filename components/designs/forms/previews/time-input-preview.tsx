"use client";
import { TimeInput } from "../fields/time-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function TimeInputPreview() {
  const form = useLocalForm(
    z.object({
      value: z.string().regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/, "時刻を正しく入力してください。"),
    }),
  );
  return (
    <FormFrame form={form} title="時刻入力" submitLabel="入力内容を確認">
      <TimeInput {...form.field("value")} label="開始時刻" required />
    </FormFrame>
  );
}
export function TimeInputThumbnail() {
  return (
    <FormThumbnail
      sample="time-input"
      title="時刻入力"
      fields={["開始時刻"]}
      kind="input"
      layout="stack"
    />
  );
}
