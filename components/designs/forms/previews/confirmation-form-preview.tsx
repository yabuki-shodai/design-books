import { ConfirmationForm } from "../structures/confirmation-form";
import { FormThumbnail } from "./form-thumbnail";
export function ConfirmationFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ConfirmationForm />
    </div>
  );
}
export function ConfirmationFormThumbnail() {
  return (
    <FormThumbnail
      sample="confirmation-form"
      title="確認画面付きフォーム"
      fields={["お名前", "お問い合わせ内容"]}
      kind="structure"
      layout="stack"
    />
  );
}
