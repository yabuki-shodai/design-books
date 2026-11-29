"use client";
import { z } from "zod";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { text, email } from "../form-rules";
const schema = z.object({ name: text("お名前"), email });
export function HorizontalForm(props: LocalFormProps = {}) {
  const form = useLocalForm(schema, props, false);
  return (
    <FormFrame {...props} form={form} title="連絡先の登録">
      <div className="space-y-5 [&>div]:sm:grid [&>div]:sm:grid-cols-[8rem_1fr] [&>div]:sm:items-start [&>div]:sm:gap-x-5 [&_label]:sm:pt-3 [&_label]:sm:mb-0">
        <TextInput {...form.field("name")} label="お名前" autoComplete="name" required />
        <TextInput
          {...form.field("email")}
          label="メールアドレス"
          type="email"
          autoComplete="email"
          required
        />
      </div>
    </FormFrame>
  );
}
