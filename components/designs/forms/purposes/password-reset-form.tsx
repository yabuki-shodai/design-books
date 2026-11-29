"use client";
import { useState } from "react";
import { z } from "zod";
import { PasswordRequirements } from "../password-requirements";
import { PasswordField } from "../fields/password-field";
import { TextInput } from "../fields/text-input";
import { FormFrame } from "../form-frame";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { email, passwordShape, passwordMatch, matchError } from "../form-rules";
const schema = z.object({ email, ...passwordShape }).refine(passwordMatch, matchError);
export function PasswordResetForm(props: LocalFormProps = {}) {
  const [password, setPassword] = useState(props.initialValues?.password ?? "");
  const form = useLocalForm(schema, props);
  return (
    <FormFrame
      {...props}
      form={form}
      title="パスワードを再設定"
      description="再設定リンクを開いた後の画面のデモです。実際のパスワードは変更しません。"
      submitLabel="デモで再設定"
      variant="panel"
    >
      <TextInput
        {...form.field("email")}
        label="メールアドレス"
        type="email"
        autoComplete="username"
        required
      />
      <PasswordField
        {...form.field("password")}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        defaultValue={undefined}
        label="新しいパスワード"
        required
        description="下記の条件を満たすテスト用パスワードを入力してください。"
        aria-describedby={`${form.id}-requirements`}
      />
      <PasswordRequirements id={`${form.id}-requirements`} value={password} />
      <PasswordField {...form.field("confirmation")} label="新しいパスワード（確認）" required />
    </FormFrame>
  );
}
