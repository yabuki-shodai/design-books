"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { CardRadioGroup } from "../selections/card-radio-group";
import { email, optionalText, selection } from "../form-rules";
export function InvitationForm(props: LocalFormProps = {}) {
  const schema = z.object({
    email,
    role: selection(["viewer", "editor", "admin"]),
    message: optionalText,
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="メンバーを招待" submitLabel="招待内容を確認">
      <TextInput {...form.field("email")} label="招待先メールアドレス" type="email" required />
      <CardRadioGroup
        {...form.field("role")}
        label="権限"
        required
        options={[
          { value: "viewer", label: "閲覧者", description: "情報の閲覧のみ" },
          { value: "editor", label: "編集者", description: "情報の閲覧と編集" },
          { value: "admin", label: "管理者", description: "メンバーと設定の管理" },
        ]}
      />
      <Textarea {...form.field("message")} label="招待メッセージ（任意）" rows={3} />
    </FormFrame>
  );
}
