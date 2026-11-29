import { ProfileEditForm } from "../purposes/profile-edit-form";
import { FormThumbnail } from "./form-thumbnail";
export function ProfileEditFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ProfileEditForm />
    </div>
  );
}
export function ProfileEditFormThumbnail() {
  return (
    <FormThumbnail
      sample="profile-edit-form"
      title="プロフィール編集"
      fields={["表示名", "自己紹介"]}
      kind="purpose"
      layout="stack"
    />
  );
}
