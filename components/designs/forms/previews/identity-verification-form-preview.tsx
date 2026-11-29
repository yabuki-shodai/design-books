import { IdentityVerificationForm } from "../purposes/identity-verification-form";
import { FormThumbnail } from "./form-thumbnail";
export function IdentityVerificationFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <IdentityVerificationForm />
    </div>
  );
}
export function IdentityVerificationFormThumbnail() {
  return (
    <FormThumbnail
      sample="identity-verification-form"
      title="本人確認"
      fields={["テスト用氏名", "書類の種類"]}
      kind="purpose"
      layout="stack"
    />
  );
}
