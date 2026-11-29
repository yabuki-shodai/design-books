"use client";
import { z } from "zod";
import { ShieldCheck } from "lucide-react";
import { TextInput } from "../fields/text-input";
import { FormFrame } from "../form-frame";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
const schema = z.object({
  otp: z
    .string()
    .regex(/^\d{6}$/, "認証コードは6桁の数字で入力してください。")
    .refine((v) => v === "123456", "テスト用の認証コード123456を入力してください。"),
});
export function TwoFactorForm(props: LocalFormProps = {}) {
  const form = useLocalForm(schema, props);
  return (
    <FormFrame
      {...props}
      form={form}
      title="二要素認証"
      description="認証アプリのコードを入力する画面のデモです。テスト用コードは123456です。"
      submitLabel="デモで確認"
      variant="panel"
    >
      <ShieldCheck aria-hidden="true" size={28} className="text-blue-700" />
      <TextInput
        {...form.field("otp")}
        label="6桁の認証コード"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        required
        placeholder="123456"
        description="コード全体を貼り付けることもできます。"
      />
    </FormFrame>
  );
}
