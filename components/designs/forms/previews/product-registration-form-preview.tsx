import { ProductRegistrationForm } from "../purposes/product-registration-form";
import { FormThumbnail } from "./form-thumbnail";
export function ProductRegistrationFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ProductRegistrationForm />
    </div>
  );
}
export function ProductRegistrationFormThumbnail() {
  return (
    <FormThumbnail
      sample="product-registration-form"
      title="商品登録"
      fields={["商品名", "販売価格"]}
      kind="purpose"
      layout="columns"
    />
  );
}
