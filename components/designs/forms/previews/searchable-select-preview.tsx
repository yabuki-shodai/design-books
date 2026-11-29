"use client";
import { SearchableSelect } from "../selections/searchable-select";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { selection } from "../form-rules";
export function SearchableSelectPreview() {
  const form = useLocalForm(
    z.object({ value: selection(["design", "development", "operations"]) }),
  );
  return (
    <FormFrame form={form} title="検索付きセレクト" submitLabel="入力内容を確認">
      <SearchableSelect
        {...form.field("value")}
        label="担当部門を検索"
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
export function SearchableSelectThumbnail() {
  return (
    <FormThumbnail
      sample="searchable-select"
      title="検索付きセレクト"
      fields={["担当部門を検索"]}
      kind="selection"
      layout="stack"
    />
  );
}
