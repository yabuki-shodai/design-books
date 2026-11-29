"use client";
import { DateRangeInput } from "../fields/date-range-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { date } from "../form-rules";
export function DateRangeInputPreview() {
  const form = useLocalForm(
    z.object({ periodStart: date, periodEnd: date }).refine((v) => v.periodStart <= v.periodEnd, {
      path: ["periodEnd"],
      message: "終了日は開始日以降にしてください。",
    }),
  );
  return (
    <FormFrame form={form} title="日付範囲入力" submitLabel="入力内容を確認">
      <DateRangeInput required error={form.errors.periodStart || form.errors.periodEnd} />
    </FormFrame>
  );
}
export function DateRangeInputThumbnail() {
  return (
    <FormThumbnail
      sample="date-range-input"
      title="日付範囲入力"
      fields={["開始日", "終了日"]}
      kind="input"
      layout="columns"
    />
  );
}
