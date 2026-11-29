import { SecuritySettingsForm } from "../purposes/security-settings-form";
import { FormThumbnail } from "./form-thumbnail";
export function SecuritySettingsFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <SecuritySettingsForm />
    </div>
  );
}
export function SecuritySettingsFormThumbnail() {
  return (
    <FormThumbnail
      sample="security-settings-form"
      title="セキュリティ設定"
      fields={["二要素認証", "自動ログアウト"]}
      kind="purpose"
      layout="stack"
    />
  );
}
