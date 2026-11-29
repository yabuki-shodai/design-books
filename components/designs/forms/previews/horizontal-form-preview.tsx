import { HorizontalForm } from "../structures/horizontal-form";
import { FormThumbnail } from "./form-thumbnail";
export function HorizontalFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <HorizontalForm />
    </div>
  );
}
export function HorizontalFormThumbnail() {
  return (
    <FormThumbnail
      sample="horizontal-form"
      title="ラベル横並びフォーム"
      fields={["お名前", "メールアドレス"]}
      kind="structure"
      layout="columns"
    />
  );
}
