"use client";
import { CurrencyInput } from "../fields/currency-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { amount } from "../form-rules";
export function CurrencyInputPreview() {
  const form = useLocalForm(z.object({ value: amount }));
  return (
    <FormFrame form={form} title="金額入力" submitLabel="入力内容を確認">
      <CurrencyInput name="value" label="ご予算（税込）" required error={form.errors.value} />
    </FormFrame>
  );
}
export function CurrencyInputThumbnail() {
  return (
    <FormThumbnail
      sample="currency-input"
      title="金額入力"
      fields={["ご予算（税込）"]}
      kind="input"
      layout="stack"
    />
  );
}
