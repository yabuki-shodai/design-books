"use client";
import { PhoneInput } from "../fields/phone-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { phone } from "../form-rules";
export function PhoneInputPreview() {
  const form = useLocalForm(z.object({ value: phone }));
  return (
    <FormFrame form={form} title="電話番号入力" submitLabel="入力内容を確認">
      <PhoneInput {...form.field("value")} label="電話番号" required />
    </FormFrame>
  );
}
export function PhoneInputThumbnail() {
  return (
    <FormThumbnail
      sample="phone-input"
      title="電話番号入力"
      fields={["電話番号"]}
      kind="input"
      layout="stack"
    />
  );
}
