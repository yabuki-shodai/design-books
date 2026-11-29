import { CompanyRegistrationForm } from "../purposes/company-registration-form";
import { FormThumbnail } from "./form-thumbnail";
export function CompanyRegistrationFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <CompanyRegistrationForm />
    </div>
  );
}
export function CompanyRegistrationFormThumbnail() {
  return (
    <FormThumbnail
      sample="company-registration-form"
      title="法人情報登録"
      fields={["会社名", "所在地", "担当者情報"]}
      kind="purpose"
      layout="columns"
    />
  );
}
