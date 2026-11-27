import type { ReactNode } from "react";

export const reportCell =
  "border border-neutral-400 px-3 py-3 align-top break-words print:px-2 print:py-2";
export const reportHead = `${reportCell} bg-neutral-50 text-left font-medium print:bg-white`;

export function ReportFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-4xl overflow-x-auto border border-neutral-200 bg-white p-4 text-sm text-neutral-900 sm:p-8 print:max-w-none print:overflow-visible print:border-0 print:p-0 print:text-[10pt] [&_table]:w-full [&_table]:min-w-[36rem] [&_table]:border-collapse print:[&_table]:min-w-0 [&_tr]:break-inside-avoid">
      {children}
    </div>
  );
}
