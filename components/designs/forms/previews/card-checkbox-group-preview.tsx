"use client";
import { CardCheckboxGroup } from "../selections/card-checkbox-group";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function CardCheckboxGroupPreview() {
  const form = useLocalForm(
    z.object({
      value: z.preprocess(
        (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]),
        z
          .array(z.string())
          .min(1, "1件以上選択してください。")
          .max(2, "2件以内で選択してください。"),
      ),
    }),
  );
  return (
    <FormFrame form={form} title="カード型の複数選択" submitLabel="入力内容を確認">
      <CardCheckboxGroup
        {...form.field("value")}
        label="デザイン"
        required
        options={[
          { value: "design", label: "デザイン", description: "画面設計・ビジュアル制作" },
          { value: "development", label: "開発", description: "Web・アプリの実装" },
          { value: "operations", label: "運用", description: "日々の業務改善" },
          { value: "archived", label: "受付終了", disabled: true },
        ]}
        maxSelections={2}
        defaultValue={[]}
      />
    </FormFrame>
  );
}
export function CardCheckboxGroupThumbnail() {
  return (
    <FormThumbnail
      sample="card-checkbox-group"
      title="カード型の複数選択"
      fields={["デザイン", "開発"]}
      kind="selection"
      layout="stack"
    />
  );
}
