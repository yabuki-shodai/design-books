"use client";
import { SelectInput } from "../selections/select-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { selection } from "../form-rules";
export function SelectInputPreview() {
  const form = useLocalForm(
    z.object({ value: selection(["design", "development", "operations"]) }),
  );
  return (
    <FormFrame form={form} title="セレクトボックス" submitLabel="入力内容を確認">
      <SelectInput
        {...form.field("value")}
        label="担当部門"
        required
        options={[
          { value: "design", label: "デザイン", description: "画面設計・ビジュアル制作" },
          { value: "development", label: "開発", description: "Web・アプリの実装" },
          { value: "operations", label: "運用", description: "日々の業務改善" },
          { value: "archived", label: "受付終了", disabled: true },
        ]}
      />
    </FormFrame>
  );
}
export function SelectInputThumbnail() {
  return (
    <FormThumbnail
      sample="select-input"
      title="セレクトボックス"
      fields={["担当部門"]}
      kind="selection"
      layout="stack"
    />
  );
}
