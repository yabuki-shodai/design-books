"use client";
import { FileUpload, type FileUploadProps } from "./file-upload";
export function ImageUpload(props: FileUploadProps) {
  return <FileUpload accept="image/jpeg,image/png,image/webp" {...props} variant="image" />;
}
