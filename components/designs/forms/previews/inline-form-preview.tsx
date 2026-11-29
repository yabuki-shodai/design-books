import { InlineForm } from "../structures/inline-form";
import { FormThumbnail } from "./form-thumbnail";
export function InlineFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <InlineForm />
    </div>
  );
}
export function InlineFormThumbnail() {
  return (
    <FormThumbnail
      sample="inline-form"
      title="横並びフォーム"
      fields={["メールアドレス"]}
      kind="structure"
      layout="underline"
    />
  );
}
