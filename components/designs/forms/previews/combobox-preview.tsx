"use client";
import { Combobox } from "../selections/combobox";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { text } from "../form-rules";
export function ComboboxPreview() {
  const form = useLocalForm(z.object({ value: text("担当分野") }));
  return (
    <FormFrame form={form} title="入力と選択の組み合わせ" submitLabel="入力内容を確認">
      <Combobox
        {...form.field("value")}
        label="担当分野"
        required
        options={[
          { value: "design", label: "デザイン", description: "画面設計・ビジュアル制作" },
          { value: "development", label: "開発", description: "Web・アプリの実装" },
          { value: "operations", label: "運用", description: "日々の業務改善" },
          { value: "archived", label: "受付終了", disabled: true },
        ]}
        clearable
      />
    </FormFrame>
  );
}
export function ComboboxThumbnail() {
  return (
    <FormThumbnail
      sample="combobox"
      title="入力と選択の組み合わせ"
      fields={["担当分野"]}
      kind="selection"
      layout="stack"
    />
  );
}
