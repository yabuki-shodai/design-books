import { AutosaveForm } from "../structures/autosave-form";
import { FormThumbnail } from "./form-thumbnail";
export function AutosaveFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <AutosaveForm />
    </div>
  );
}
export function AutosaveFormThumbnail() {
  return (
    <FormThumbnail
      sample="autosave-form"
      title="自動保存フォーム"
      fields={["タイトル", "本文"]}
      kind="structure"
      layout="stack"
    />
  );
}
