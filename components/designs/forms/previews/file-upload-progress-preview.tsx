import { FileUploadProgress } from "../uploads/file-upload-progress";
import { FormThumbnail } from "./form-thumbnail";
export function FileUploadProgressPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <FileUploadProgress />
    </div>
  );
}
export function FileUploadProgressThumbnail() {
  return (
    <FormThumbnail
      sample="file-upload-progress"
      title="アップロード進捗"
      fields={["テスト用ファイルを選択"]}
      kind="upload"
      layout="stack"
    />
  );
}
