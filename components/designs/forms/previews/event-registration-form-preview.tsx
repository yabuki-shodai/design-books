import { EventRegistrationForm } from "../purposes/event-registration-form";
import { FormThumbnail } from "./form-thumbnail";
export function EventRegistrationFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <EventRegistrationForm />
    </div>
  );
}
export function EventRegistrationFormThumbnail() {
  return (
    <FormThumbnail
      sample="event-registration-form"
      title="イベント参加登録"
      fields={["参加方法", "参加者名"]}
      kind="purpose"
      layout="stack"
    />
  );
}
