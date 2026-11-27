import { Search } from "lucide-react";
import type { ReactNode } from "react";

export const NoSearchResultsEmptyState = ({
  title = "検索条件に一致する結果がありません",
  message = "キーワードや絞り込み条件を変更して、もう一度お試しください。",
  action,
  className = "",
}: { title?: string; message?: ReactNode; action?: ReactNode; className?: string } = {}) => {
  return (
    <div
      role="status"
      className={`flex w-full flex-col items-center rounded-xl border border-gray-200 bg-white px-6 py-10 text-center ${className}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-lg text-gray-500">
        <Search aria-hidden="true" className="size-5" />
      </div>
      <p className="mt-4 text-base font-medium text-gray-900">{title}</p>
      <p className="mt-2 text-sm leading-6 text-gray-500">{message}</p>
      {action ?? (
        <button
          type="button"
          className="mt-5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          条件を見直す
        </button>
      )}
    </div>
  );
};
