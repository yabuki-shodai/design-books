import { TwoColumnForm } from "../structures/two-column-form";
import { FormThumbnail } from "./form-thumbnail";
export function TwoColumnFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <TwoColumnForm />
    </div>
  );
}
export function TwoColumnFormThumbnail() {
  return (
    <FormThumbnail
      sample="two-column-form"
      title="2カラムフォーム"
      fields={["姓", "名", "部署名"]}
      kind="structure"
      layout="columns"
    />
  );
}
