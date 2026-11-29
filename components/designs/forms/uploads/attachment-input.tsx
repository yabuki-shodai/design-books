"use client";
import { FileUpload, type FileUploadProps } from "./file-upload";
export function AttachmentInput(props: FileUploadProps) {
  return (
    <FileUpload
      label="添付ファイル"
      accept=".pdf,.txt,.png,.jpg,.jpeg"
      {...props}
      multiple
      variant="attachment"
    />
  );
}
