"use client";
import { FileUpload, type FileUploadProps } from "./file-upload";
export function AvatarUpload(props: FileUploadProps) {
  return (
    <FileUpload
      label="プロフィール画像"
      accept="image/jpeg,image/png,image/webp"
      {...props}
      multiple={false}
      variant="avatar"
    />
  );
}
