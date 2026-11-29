"use client";
import { SegmentedControl } from "../selections/segmented-control";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { selection } from "../form-rules";
export function SegmentedControlPreview() {
  const form = useLocalForm(
    z.object({ value: selection(["design", "development", "operations"]) }),
  );
  return (
    <FormFrame form={form} title="セグメント選択" submitLabel="入力内容を確認">
      <SegmentedControl
        {...form.field("value")}
        label="デザイン"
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
export function SegmentedControlThumbnail() {
  return (
    <FormThumbnail
      sample="segmented-control"
      title="セグメント選択"
      fields={["デザイン", "開発"]}
      kind="selection"
      layout="stack"
    />
  );
}
