"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { Textarea } from "../fields/textarea";
import { SelectInput } from "../selections/select-input";
import { RadioGroup } from "../selections/radio-group";
import { optionalText, selection } from "../form-rules";
export function SurveyForm(props: LocalFormProps = {}) {
  const schema = z.object({
    satisfaction: selection(["good", "normal", "bad"]),
    frequency: selection(["daily", "weekly", "monthly"]),
    comment: optionalText,
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="ご利用アンケート" submitLabel="回答を確認">
      <RadioGroup
        {...form.field("satisfaction")}
        label="サービスの満足度"
        required
        options={[
          { value: "good", label: "満足" },
          { value: "normal", label: "どちらともいえない" },
          { value: "bad", label: "不満" },
        ]}
      />
      <SelectInput
        {...form.field("frequency")}
        label="ご利用頻度"
        required
        options={[
          { value: "daily", label: "ほぼ毎日" },
          { value: "weekly", label: "週に数回" },
          { value: "monthly", label: "月に数回" },
        ]}
      />
      <Textarea {...form.field("comment")} label="改善してほしい点（任意）" />
    </FormFrame>
  );
}
