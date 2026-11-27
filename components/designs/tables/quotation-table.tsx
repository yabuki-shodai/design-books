import { BillingTable, type BillingDocument } from "./billing-table";

export function QuotationTable({ document }: { document: BillingDocument }) {
  return <BillingTable document={document} kind="見積書" />;
}
