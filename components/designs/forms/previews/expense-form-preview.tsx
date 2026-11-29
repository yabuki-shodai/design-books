import { ExpenseForm } from "../purposes/expense-form";
import { FormThumbnail } from "./form-thumbnail";
export function ExpenseFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ExpenseForm />
    </div>
  );
}
export function ExpenseFormThumbnail() {
  return (
    <FormThumbnail
      sample="expense-form"
      title="経費申請"
      fields={["利用日", "金額"]}
      kind="purpose"
      layout="columns"
    />
  );
}
