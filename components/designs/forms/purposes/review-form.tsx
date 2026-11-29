"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { RatingInput } from "../selections/rating-input";
import { text } from "../form-rules";
export function ReviewForm(props: LocalFormProps = {}) {
  const schema = z.object({
    rating: z.coerce.number().min(1, "評価を選択してください。").max(5),
    title: text("タイトル", 80),
    review: text("レビュー", 2000),
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="レビューを書く" submitLabel="投稿内容を確認">
      <p className="border-b border-neutral-200 pb-4 text-sm text-neutral-600">
        デスクノート / ネイビー
      </p>
      <RatingInput name="rating" label="総合評価" required error={form.errors.rating} />
      <TextInput {...form.field("title")} label="タイトル" required />
      <Textarea
        {...form.field("review")}
        label="レビュー"
        description="使用感や気に入った点を教えてください。"
        required
      />
    </FormFrame>
  );
}
