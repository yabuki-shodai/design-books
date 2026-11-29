"use client";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { PasswordField } from "../fields/password-field";
import type { LocalFormState } from "../use-local-form";
import { text } from "../form-rules";
export const paymentShape = {
  cardNumber: text("テスト用カード番号").refine(
    (v) => v.replace(/[ -]/g, "") === "4242424242424242",
    "テスト用の番号4242 4242 4242 4242を入力してください。",
  ),
  expiry: text("有効期限").regex(
    /^(0[1-9]|1[0-2])\/[0-9]{2}$/,
    "有効期限は月/年の形式で入力してください（例：12/39）。",
  ),
  cvc: z.string().regex(/^\d{3,4}$/, "セキュリティコードは3〜4桁の数字で入力してください。"),
  cardName: text("カード名義").regex(/^[A-Za-z ]+$/, "カード名義は半角英字で入力してください。"),
};
export function PaymentFields({ form }: { form: LocalFormState }) {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-4 font-medium">テスト用の支払い情報</legend>
      <p className="border-l-2 border-amber-500 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
        テスト情報のみ入力してください。カード番号：4242 4242 4242
        4242、有効期限：12/39、コード：123、名義：TEST USER。決済・保存・送信は行いません。
      </p>
      <TextInput
        {...form.field("cardNumber")}
        label="テスト用カード番号"
        inputMode="numeric"
        autoComplete="off"
        placeholder="4242 4242 4242 4242"
        required
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          {...form.field("expiry")}
          label="有効期限（月/年）"
          inputMode="numeric"
          autoComplete="off"
          placeholder="12/39"
          required
        />
        <PasswordField
          {...form.field("cvc")}
          label="セキュリティコード"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          required
        />
      </div>
      <TextInput
        {...form.field("cardName")}
        label="カード名義"
        autoComplete="off"
        placeholder="TEST USER"
        required
      />
    </fieldset>
  );
}
