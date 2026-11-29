"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { Textarea } from "../fields/textarea";
import { SelectInput } from "../selections/select-input";
import { DateRangeInput } from "../fields/date-range-input";
import { text, optionalText, date, selection } from "../form-rules";
export function LeaveRequestForm(props: LocalFormProps = {}) {
  const schema = z
    .object({
      type: selection(["paid", "special", "absence"]),
      periodStart: date,
      periodEnd: date,
      reason: text("申請理由", 1000),
      handover: optionalText,
    })
    .refine((v) => v.periodStart <= v.periodEnd, {
      path: ["periodEnd"],
      message: "終了日は開始日以降にしてください。",
    });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="休暇の申請"
      variant="sections"
      submitLabel="申請内容を確認"
    >
      <SelectInput
        {...form.field("type")}
        label="休暇区分"
        required
        options={[
          { value: "paid", label: "有給休暇" },
          { value: "special", label: "特別休暇" },
          { value: "absence", label: "欠勤" },
        ]}
      />
      <DateRangeInput
        name="period"
        required
        error={form.errors.periodStart || form.errors.periodEnd}
      />
      <Textarea {...form.field("reason")} label="申請理由" required />
      <Textarea {...form.field("handover")} label="引き継ぎ事項（任意）" rows={3} />
    </FormFrame>
  );
}
