"use client";
import { useState } from "react";
import { TagInput } from "../fields/tag-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function TagInputPreview() {
  const [values, setValues] = useState(["デザイン"]);
  const [inputValue, setInputValue] = useState("");
  const form = useLocalForm(
    z.object({
      tags: z.preprocess(
        (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]),
        z.array(z.string()).min(1, "タグを1件以上追加してください。").max(5, "タグは5件までです。"),
      ),
    }),
  );
  return (
    <FormFrame form={form} title="タグ入力" submitLabel="入力内容を確認">
      <TagInput
        id={`${form.id}-tags`}
        label="タグ"
        values={values}
        inputValue={inputValue}
        onValuesChange={(next) => {
          setValues(next);
          requestAnimationFrame(() => form.revalidate());
        }}
        onInputValueChange={setInputValue}
        maxSelections={5}
        required
        error={form.errors.tags}
        description="カンマ・空白・改行で区切って追加できます。"
        placeholder="タグを入力"
      />
      {values.map((value) => (
        <input key={value} type="hidden" name="tags" value={value} />
      ))}
    </FormFrame>
  );
}
export function TagInputThumbnail() {
  return (
    <FormThumbnail
      sample="tag-input"
      title="タグ入力"
      fields={["タグ"]}
      kind="input"
      layout="stack"
    />
  );
}
