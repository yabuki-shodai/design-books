import { WizardForm } from "../structures/wizard-form";
import { FormThumbnail } from "./form-thumbnail";
export function WizardFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <WizardForm />
    </div>
  );
}
export function WizardFormThumbnail() {
  return (
    <FormThumbnail
      sample="wizard-form"
      title="分岐する申し込みフォーム"
      fields={["利用区分", "会社情報"]}
      kind="structure"
      layout="stack"
    />
  );
}
