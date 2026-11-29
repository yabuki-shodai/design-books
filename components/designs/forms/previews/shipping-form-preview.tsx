import { ShippingForm } from "../purposes/shipping-form";
import { FormThumbnail } from "./form-thumbnail";
export function ShippingFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ShippingForm />
    </div>
  );
}
export function ShippingFormThumbnail() {
  return (
    <FormThumbnail
      sample="shipping-form"
      title="配送先登録"
      fields={["受取人名", "郵便番号"]}
      kind="purpose"
      layout="stack"
    />
  );
}
