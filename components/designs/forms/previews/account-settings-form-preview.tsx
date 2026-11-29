import { AccountSettingsForm } from "../purposes/account-settings-form";
import { FormThumbnail } from "./form-thumbnail";
export function AccountSettingsFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <AccountSettingsForm />
    </div>
  );
}
export function AccountSettingsFormThumbnail() {
  return (
    <FormThumbnail
      sample="account-settings-form"
      title="アカウント設定"
      fields={["メールアドレス", "表示言語"]}
      kind="purpose"
      layout="stack"
    />
  );
}
