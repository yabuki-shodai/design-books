import { BillingTable, type BillingDocument } from "./billing-table";

export function InvoiceTable({ document }: { document: BillingDocument }) {
  return <BillingTable document={document} kind="請求書" />;
}
