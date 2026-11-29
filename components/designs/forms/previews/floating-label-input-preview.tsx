"use client";
import { FloatingLabelInput } from "../fields/floating-label-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { email } from "../form-rules";
export function FloatingLabelInputPreview() {
  const form = useLocalForm(z.object({ value: email }));
  return (
    <FormFrame form={form} title="フローティングラベル入力" submitLabel="入力内容を確認">
      <FloatingLabelInput
        {...form.field("value")}
        label="メールアドレス"
        required
        type="email"
        autoComplete="email"
      />
    </FormFrame>
  );
}
export function FloatingLabelInputThumbnail() {
  return (
    <FormThumbnail
      sample="floating-label-input"
      title="フローティングラベル入力"
      fields={["メールアドレス"]}
      kind="input"
      layout="stack"
    />
  );
}
