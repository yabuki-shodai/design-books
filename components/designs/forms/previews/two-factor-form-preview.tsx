import { TwoFactorForm } from "../purposes/two-factor-form";
import { FormThumbnail } from "./form-thumbnail";
export function TwoFactorFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <TwoFactorForm />
    </div>
  );
}
export function TwoFactorFormThumbnail() {
  return (
    <FormThumbnail
      sample="two-factor-form"
      title="二要素認証"
      fields={["6桁の認証コード"]}
      kind="purpose"
      layout="stack"
    />
  );
}
