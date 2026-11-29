import { LeaveRequestForm } from "../purposes/leave-request-form";
import { FormThumbnail } from "./form-thumbnail";
export function LeaveRequestFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <LeaveRequestForm />
    </div>
  );
}
export function LeaveRequestFormThumbnail() {
  return (
    <FormThumbnail
      sample="leave-request-form"
      title="休暇申請"
      fields={["休暇区分", "対象期間"]}
      kind="purpose"
      layout="stack"
    />
  );
}
