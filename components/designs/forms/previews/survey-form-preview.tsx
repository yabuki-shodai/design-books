import { SurveyForm } from "../purposes/survey-form";
import { FormThumbnail } from "./form-thumbnail";
export function SurveyFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <SurveyForm />
    </div>
  );
}
export function SurveyFormThumbnail() {
  return (
    <FormThumbnail
      sample="survey-form"
      title="アンケート"
      fields={["満足度", "ご利用頻度"]}
      kind="purpose"
      layout="stack"
    />
  );
}
