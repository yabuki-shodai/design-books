import { AccordionForm } from "../structures/accordion-form";
import { FormThumbnail } from "./form-thumbnail";
export function AccordionFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <AccordionForm />
    </div>
  );
}
export function AccordionFormThumbnail() {
  return (
    <FormThumbnail
      sample="accordion-form"
      title="折りたたみ式フォーム"
      fields={["会社情報", "ご連絡先"]}
      kind="structure"
      layout="stack"
    />
  );
}
