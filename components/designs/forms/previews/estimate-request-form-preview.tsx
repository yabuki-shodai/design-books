import { EstimateRequestForm } from "../purposes/estimate-request-form";
import { FormThumbnail } from "./form-thumbnail";
export function EstimateRequestFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <EstimateRequestForm />
    </div>
  );
}
export function EstimateRequestFormThumbnail() {
  return (
    <FormThumbnail
      sample="estimate-request-form"
      title="見積もり依頼"
      fields={["ご依頼の種類", "ご予算"]}
      kind="purpose"
      layout="stack"
    />
  );
}
