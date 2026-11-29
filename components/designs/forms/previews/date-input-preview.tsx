"use client";
import { DateInput } from "../fields/date-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { date } from "../form-rules";
export function DateInputPreview() {
  const form = useLocalForm(z.object({ value: date }));
  return (
    <FormFrame form={form} title="日付入力" submitLabel="入力内容を確認">
      <DateInput {...form.field("value")} label="ご希望の日付" required />
    </FormFrame>
  );
}
export function DateInputThumbnail() {
  return (
    <FormThumbnail
      sample="date-input"
      title="日付入力"
      fields={["ご希望の日付"]}
      kind="input"
      layout="stack"
    />
  );
}
