import { JobApplicationForm } from "../purposes/job-application-form";
import { FormThumbnail } from "./form-thumbnail";
export function JobApplicationFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <JobApplicationForm />
    </div>
  );
}
export function JobApplicationFormThumbnail() {
  return (
    <FormThumbnail
      sample="job-application-form"
      title="求人応募"
      fields={["応募職種", "お名前"]}
      kind="purpose"
      layout="stack"
    />
  );
}
