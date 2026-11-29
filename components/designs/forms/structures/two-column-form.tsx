"use client";
import { z } from "zod";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { text, email } from "../form-rules";
const schema = z.object({
  lastName: text("姓"),
  firstName: text("名"),
  email,
  department: text("部署名"),
});
export function TwoColumnForm(props: LocalFormProps = {}) {
  const form = useLocalForm(schema, props, false);
  return (
    <FormFrame {...props} form={form} title="担当者情報" variant="sections">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput {...form.field("lastName")} label="姓" autoComplete="family-name" required />
        <TextInput {...form.field("firstName")} label="名" autoComplete="given-name" required />
        <TextInput
          {...form.field("email")}
          label="メールアドレス"
          type="email"
          autoComplete="email"
          required
        />
        <TextInput {...form.field("department")} label="部署名" required />
      </div>
    </FormFrame>
  );
}
