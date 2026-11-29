"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { useState } from "react";
import { TextInput } from "../fields/text-input";
import { SelectInput } from "../selections/select-input";
import { DateInput } from "../fields/date-input";
import { ImageUpload } from "../uploads/image-upload";
import { text, date, selection } from "../form-rules";
export function IdentityVerificationForm(props: LocalFormProps = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const schema = z
    .object({
      name: text("テスト用氏名"),
      birthDate: date,
      documentType: selection(["license", "passport", "other"]),
    })
    .superRefine((_, ctx) => {
      if (!files.length)
        ctx.addIssue({
          code: "custom",
          path: ["document"],
          message: "テスト用の画像ファイルを選択してください。",
        });
    });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="本人確認のデモ"
      variant="sections"
      submitLabel="デモの確認画面へ"
    >
      <p className="border-l-2 border-amber-500 bg-amber-50 px-3 py-3 text-sm leading-6 text-amber-900">
        架空の氏名・生年月日と、テスト用の画像を使用してください。実在する本人確認書類は選択しないでください。書類は保存・送信されません。
      </p>
      <ol className="flex gap-3 text-xs text-neutral-600" aria-label="確認の進捗">
        <li aria-current="step">1. 情報入力</li>
        <li>2. 内容確認</li>
        <li>3. デモ完了</li>
      </ol>
      <TextInput
        {...form.field("name")}
        label="テスト用氏名"
        autoComplete="off"
        placeholder="サンプル 太郎"
        required
      />
      <DateInput
        {...form.field("birthDate")}
        label="テスト用生年月日"
        autoComplete="off"
        required
      />
      <SelectInput
        {...form.field("documentType")}
        label="書類の種類"
        required
        options={[
          { value: "license", label: "運転免許証（デモ）" },
          { value: "passport", label: "パスポート（デモ）" },
          { value: "other", label: "その他（デモ）" },
        ]}
      />
      <ImageUpload
        name="document"
        label="テスト用の書類画像"
        required
        onFileSelect={setFiles}
        error={form.errors.document}
      />
    </FormFrame>
  );
}
