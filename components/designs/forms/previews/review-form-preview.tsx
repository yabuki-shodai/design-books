import { ReviewForm } from "../purposes/review-form";
import { FormThumbnail } from "./form-thumbnail";
export function ReviewFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ReviewForm />
    </div>
  );
}
export function ReviewFormThumbnail() {
  return (
    <FormThumbnail
      sample="review-form"
      title="レビュー投稿"
      fields={["総合評価", "レビュー"]}
      kind="purpose"
      layout="stack"
    />
  );
}
