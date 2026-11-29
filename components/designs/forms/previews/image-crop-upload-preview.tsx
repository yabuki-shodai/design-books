import { ImageCropUpload } from "../uploads/image-crop-upload";
import { FormThumbnail } from "./form-thumbnail";
export function ImageCropUploadPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ImageCropUpload />
    </div>
  );
}
export function ImageCropUploadThumbnail() {
  return (
    <FormThumbnail
      sample="image-crop-upload"
      title="画像トリミング"
      fields={["テスト用ファイルを選択"]}
      kind="upload"
      layout="stack"
    />
  );
}
