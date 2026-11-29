"use client";
import { TreeSelect } from "../selections/tree-select";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function TreeSelectPreview() {
  const form = useLocalForm(
    z.object({
      value: z.preprocess(
        (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]),
        z.array(z.string()).min(1, "部署を1件以上選択してください。"),
      ),
    }),
  );
  return (
    <FormFrame form={form} title="階層型選択" submitLabel="入力内容を確認">
      <TreeSelect
        name="value"
        label="対象部署"
        error={form.errors.value}
        required
        options={[
          {
            value: "sales",
            label: "営業本部",
            children: [
              { value: "east", label: "東日本営業部" },
              { value: "west", label: "西日本営業部" },
            ],
          },
          {
            value: "product",
            label: "開発本部",
            children: [
              { value: "web", label: "Web開発部" },
              { value: "app", label: "アプリ開発部" },
            ],
          },
        ]}
      />
    </FormFrame>
  );
}
export function TreeSelectThumbnail() {
  return (
    <FormThumbnail
      sample="tree-select"
      title="階層型選択"
      fields={["営業本部", "東日本営業部"]}
      kind="selection"
      layout="stack"
    />
  );
}
