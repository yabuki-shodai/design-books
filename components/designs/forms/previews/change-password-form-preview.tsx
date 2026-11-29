import { ChangePasswordForm } from "../purposes/change-password-form";
import { FormThumbnail } from "./form-thumbnail";
export function ChangePasswordFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ChangePasswordForm />
    </div>
  );
}
export function ChangePasswordFormThumbnail() {
  return (
    <FormThumbnail
      sample="change-password-form"
      title="パスワード変更"
      fields={["現在のパスワード", "新しいパスワード"]}
      kind="purpose"
      layout="stack"
    />
  );
}
