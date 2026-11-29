"use client";
import { DropzoneUpload } from "../uploads/dropzone-upload";
import { FormThumbnail } from "./form-thumbnail";
import { useState } from "react";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function DropzoneUploadPreview() {
  const [files, setFiles] = useState<File[]>([]);
  const form = useLocalForm(
    z.object({}).refine(() => files.length > 0, {
      path: ["file"],
      message: "テスト用のファイルを選択してください。",
    }),
  );
  return (
    <FormFrame form={form} title="ドラッグ＆ドロップ" submitLabel="選択内容を確認">
      <DropzoneUpload
        multiple
        maxFiles={5}
        name="file"
        required
        onFileSelect={setFiles}
        error={form.errors.file}
      />
    </FormFrame>
  );
}
export function DropzoneUploadThumbnail() {
  return (
    <FormThumbnail
      sample="dropzone-upload"
      title="ドラッグ＆ドロップ"
      fields={["テスト用ファイルを選択"]}
      kind="upload"
      layout="stack"
    />
  );
}
