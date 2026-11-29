"use client";
import { RatingInput } from "../selections/rating-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function RatingInputPreview() {
  const form = useLocalForm(
    z.object({ value: z.coerce.number().min(1, "評価を選択してください。").max(5) }),
  );
  return (
    <FormFrame form={form} title="星評価" submitLabel="入力内容を確認">
      <RatingInput name="value" label="総合評価" required error={form.errors.value} />
    </FormFrame>
  );
}
export function RatingInputThumbnail() {
  return (
    <FormThumbnail
      sample="rating-input"
      title="星評価"
      fields={["総合評価"]}
      kind="selection"
      layout="stack"
    />
  );
}
