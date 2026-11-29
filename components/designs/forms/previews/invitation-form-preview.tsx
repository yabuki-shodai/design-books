import { InvitationForm } from "../purposes/invitation-form";
import { FormThumbnail } from "./form-thumbnail";
export function InvitationFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <InvitationForm />
    </div>
  );
}
export function InvitationFormThumbnail() {
  return (
    <FormThumbnail
      sample="invitation-form"
      title="メンバー招待"
      fields={["招待先メールアドレス", "権限"]}
      kind="purpose"
      layout="stack"
    />
  );
}
