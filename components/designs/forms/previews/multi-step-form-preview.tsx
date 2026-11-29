import { MultiStepForm } from "../structures/multi-step-form";
import { FormThumbnail } from "./form-thumbnail";
export function MultiStepFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <MultiStepForm />
    </div>
  );
}
export function MultiStepFormThumbnail() {
  return (
    <FormThumbnail
      sample="multi-step-form"
      title="ステップ形式フォーム"
      fields={["基本情報", "利用目的"]}
      kind="structure"
      layout="stack"
    />
  );
}
