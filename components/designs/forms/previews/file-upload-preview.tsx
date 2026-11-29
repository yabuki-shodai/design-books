"use client";
import { FileUpload } from "../uploads/file-upload";
import { FormThumbnail } from "./form-thumbnail";
import { useState } from "react";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function FileUploadPreview() {
  const [files, setFiles] = useState<File[]>([]);
  const form = useLocalForm(
    z.object({}).refine(() => files.length > 0, {
      path: ["file"],
      message: "テスト用のファイルを選択してください。",
    }),
  );
  return (
    <FormFrame form={form} title="ファイル選択" submitLabel="選択内容を確認">
      <FileUpload name="file" required onFileSelect={setFiles} error={form.errors.file} />
    </FormFrame>
  );
}
export function FileUploadThumbnail() {
  return (
    <FormThumbnail
      sample="file-upload"
      title="ファイル選択"
      fields={["テスト用ファイルを選択"]}
      kind="upload"
      layout="stack"
    />
  );
}
