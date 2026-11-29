import { ConditionalForm } from "../structures/conditional-form";
import { FormThumbnail } from "./form-thumbnail";
export function ConditionalFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ConditionalForm />
    </div>
  );
}
export function ConditionalFormThumbnail() {
  return (
    <FormThumbnail
      sample="conditional-form"
      title="条件付きフォーム"
      fields={["利用区分", "お名前"]}
      kind="structure"
      layout="stack"
    />
  );
}
