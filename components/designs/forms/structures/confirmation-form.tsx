"use client";
import { z } from "zod";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { text, email } from "../form-rules";
const schema = z.object({ name: text("お名前"), email, message: text("お問い合わせ内容", 2000) });
export function ConfirmationForm(props: LocalFormProps = {}) {
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="お問い合わせ" submitLabel="確認画面へ">
      <TextInput {...form.field("name")} label="お名前" required />
      <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
      <Textarea {...form.field("message")} label="お問い合わせ内容" required />
    </FormFrame>
  );
}
