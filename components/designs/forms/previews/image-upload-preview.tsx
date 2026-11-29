"use client";
import { ImageUpload } from "../uploads/image-upload";
import { FormThumbnail } from "./form-thumbnail";
import { useState } from "react";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function ImageUploadPreview() {
  const [files, setFiles] = useState<File[]>([]);
  const form = useLocalForm(
    z.object({}).refine(() => files.length > 0, {
      path: ["file"],
      message: "テスト用のファイルを選択してください。",
    }),
  );
  return (
    <FormFrame form={form} title="画像プレビュー" submitLabel="選択内容を確認">
      <ImageUpload name="file" required onFileSelect={setFiles} error={form.errors.file} />
    </FormFrame>
  );
}
export function ImageUploadThumbnail() {
  return (
    <FormThumbnail
      sample="image-upload"
      title="画像プレビュー"
      fields={["テスト用ファイルを選択"]}
      kind="upload"
      layout="stack"
    />
  );
}
