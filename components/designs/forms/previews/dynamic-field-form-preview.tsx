import { DynamicFieldForm } from "../structures/dynamic-field-form";
import { FormThumbnail } from "./form-thumbnail";
export function DynamicFieldFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <DynamicFieldForm />
    </div>
  );
}
export function DynamicFieldFormThumbnail() {
  return (
    <FormThumbnail
      sample="dynamic-field-form"
      title="入力欄の追加・削除"
      fields={["招待先メールアドレス"]}
      kind="structure"
      layout="stack"
    />
  );
}
