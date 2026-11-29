"use client";
import { CharacterLimitInput } from "../fields/character-limit-input";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { text } from "../form-rules";
import { graphemeCount } from "../fields/character-limit-input";
export function CharacterLimitInputPreview() {
  const form = useLocalForm(
    z.object({
      value: text("ひとこと紹介").refine(
        (v) => graphemeCount(v) <= 40,
        "40文字以内で入力してください。",
      ),
    }),
  );
  return (
    <FormFrame form={form} title="文字数制限付き入力" submitLabel="入力内容を確認">
      <CharacterLimitInput {...form.field("value")} label="ひとこと紹介" required maxLength={40} />
    </FormFrame>
  );
}
export function CharacterLimitInputThumbnail() {
  return (
    <FormThumbnail
      sample="character-limit-input"
      title="文字数制限付き入力"
      fields={["ひとこと紹介"]}
      kind="input"
      layout="stack"
    />
  );
}
