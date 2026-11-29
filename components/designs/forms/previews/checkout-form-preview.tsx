import { CheckoutForm } from "../purposes/checkout-form";
import { FormThumbnail } from "./form-thumbnail";
export function CheckoutFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <CheckoutForm />
    </div>
  );
}
export function CheckoutFormThumbnail() {
  return (
    <FormThumbnail
      sample="checkout-form"
      title="購入手続き"
      fields={["配送先", "テスト用支払い情報"]}
      kind="purpose"
      layout="stack"
    />
  );
}
