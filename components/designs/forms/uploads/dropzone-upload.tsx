"use client";
import { FileUpload, type FileUploadProps } from "./file-upload";
export function DropzoneUpload(props: FileUploadProps) {
  return <FileUpload {...props} variant="dropzone" />;
}
