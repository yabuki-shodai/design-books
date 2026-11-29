import { PasswordResetForm } from "../purposes/password-reset-form";
import { FormThumbnail } from "./form-thumbnail";
export function PasswordResetFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <PasswordResetForm />
    </div>
  );
}
export function PasswordResetFormThumbnail() {
  return (
    <FormThumbnail
      sample="password-reset-form"
      title="パスワード再設定"
      fields={["メールアドレス", "新しいパスワード"]}
      kind="purpose"
      layout="stack"
    />
  );
}
