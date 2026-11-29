"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { PhoneInput } from "../fields/phone-input";
import { AddressFields } from "./address-fields";
import { text, email, phone, addressShape } from "../form-rules";
export function CompanyRegistrationForm(props: LocalFormProps = {}) {
  const schema = z.object({
    company: text("会社名"),
    corporateNumber: z.union([
      z.literal(""),
      z.string().regex(/^\d{13}$/, "法人番号は13桁で入力してください。"),
    ]),
    ...addressShape,
    contact: text("担当者名"),
    email,
    phone,
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="法人情報の登録" variant="sections">
      <fieldset className="space-y-5 border-b border-neutral-200 pb-6">
        <legend className="mb-4 font-semibold">法人情報</legend>
        <TextInput {...form.field("company")} label="会社名" autoComplete="organization" required />
        <TextInput
          {...form.field("corporateNumber")}
          label="法人番号（任意）"
          inputMode="numeric"
          maxLength={13}
          description="13桁の数字で入力してください。"
        />
      </fieldset>
      <AddressFields form={form} />
      <fieldset className="space-y-5 border-t border-neutral-200 pt-5">
        <legend className="mb-4 font-semibold">担当者情報</legend>
        <TextInput {...form.field("contact")} label="担当者名" required />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
          <PhoneInput {...form.field("phone")} label="電話番号" required />
        </div>
      </fieldset>
    </FormFrame>
  );
}
