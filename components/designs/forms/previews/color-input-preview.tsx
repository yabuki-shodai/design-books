"use client";
import { ColorInput } from "../fields/color-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function ColorInputPreview() {
  const form = useLocalForm(
    z.object({ value: z.string().regex(/^#[a-fA-F0-9]{6}$/, "色を選択してください。") }),
  );
  return (
    <FormFrame form={form} title="色の選択" submitLabel="入力内容を確認">
      <ColorInput {...form.field("value")} label="テーマカラー" defaultValue="#2563eb" />
    </FormFrame>
  );
}
export function ColorInputThumbnail() {
  return (
    <FormThumbnail
      sample="color-input"
      title="色の選択"
      fields={["テーマカラー"]}
      kind="input"
      layout="stack"
    />
  );
}
