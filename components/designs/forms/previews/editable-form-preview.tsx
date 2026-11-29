import { EditableForm } from "../structures/editable-form";
import { FormThumbnail } from "./form-thumbnail";
export function EditableFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <EditableForm />
    </div>
  );
}
export function EditableFormThumbnail() {
  return (
    <FormThumbnail
      sample="editable-form"
      title="閲覧・編集切り替え"
      fields={["表示名", "メールアドレス"]}
      kind="structure"
      layout="stack"
    />
  );
}
