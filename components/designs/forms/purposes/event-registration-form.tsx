"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { CardRadioGroup } from "../selections/card-radio-group";
import { NumberInput } from "../fields/number-input";
import { text, email, optionalText, selection } from "../form-rules";
export function EventRegistrationForm(props: LocalFormProps = {}) {
  const schema = z.object({
    name: text("参加者名"),
    email,
    ticket: selection(["onsite", "online"]),
    guests: z.coerce
      .number()
      .int()
      .min(1, "参加人数は1名以上にしてください。")
      .max(5, "参加人数は5名までです。"),
    request: optionalText,
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="イベント参加登録" submitLabel="登録内容を確認">
      <div className="border-b border-neutral-200 pb-4 text-sm">
        <p className="font-medium">デザイン勉強会</p>
        <p className="mt-1 text-neutral-600">サンプルイベント・参加無料</p>
      </div>
      <CardRadioGroup
        {...form.field("ticket")}
        label="参加方法"
        required
        options={[
          { value: "onsite", label: "会場参加", description: "東京・丸の内" },
          { value: "online", label: "オンライン参加", description: "配信で視聴" },
        ]}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput {...form.field("name")} label="参加者名" required />
        <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
      </div>
      <NumberInput
        {...form.field("guests")}
        label="参加人数"
        min={1}
        max={5}
        defaultValue={1}
        required
      />
      <Textarea {...form.field("request")} label="配慮が必要な事項（任意）" rows={3} />
    </FormFrame>
  );
}
