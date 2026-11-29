"use client";
import { useState } from "react";
import { z } from "zod";
import { PasswordRequirements } from "../password-requirements";
import { PasswordField } from "../fields/password-field";
import { FormFrame } from "../form-frame";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { text, passwordShape, passwordMatch, matchError } from "../form-rules";
const schema = z
  .object({ currentPassword: text("現在のパスワード"), ...passwordShape })
  .refine(passwordMatch, matchError)
  .refine((v) => v.currentPassword !== v.password, {
    path: ["password"],
    message: "現在のパスワードと異なるものを入力してください。",
  });
export function ChangePasswordForm(props: LocalFormProps = {}) {
  const [password, setPassword] = useState(props.initialValues?.password ?? "");
  const form = useLocalForm(schema, props);
  return (
    <FormFrame
      {...props}
      form={form}
      title="パスワードの変更"
      description="テスト用のパスワードを使用してください。認証処理は行いません。"
      submitLabel="デモで変更"
    >
      <PasswordField
        {...form.field("currentPassword")}
        label="現在のパスワード"
        autoComplete="current-password"
        required
      />
      <div className="space-y-4 border-t border-neutral-200 pt-5">
        <PasswordField
          {...form.field("password")}
          value={password}
          defaultValue={undefined}
          onChange={(e) => setPassword(e.target.value)}
          label="新しいパスワード"
          required
        />
        <PasswordRequirements id={`${form.id}-requirements`} value={password} />
        <PasswordField {...form.field("confirmation")} label="新しいパスワード（確認）" required />
      </div>
    </FormFrame>
  );
}
