import Link from "next/link";
import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";
export function SuccessState({
  title = "登録が完了しました",
  message = "入力いただいた内容を受け付けました。",
  action,
  className = "",
}: { title?: ReactNode; message?: ReactNode; action?: ReactNode; className?: string } = {}) {
  return (
    <section
      role="status"
      className={`flex w-full flex-col items-center rounded-xl border border-neutral-200 p-6 text-center sm:p-10 ${className}`}
    >
      <span className="mb-4 rounded-full p-3 text-emerald-700 bg-emerald-50">
        <CircleCheck aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm leading-6 text-neutral-500">{message}</div>
      <div className="mt-5">
        {action === undefined ? (
          <Link
            href="/categories/feedback"
            className="inline-flex rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            一覧に戻る
          </Link>
        ) : (
          action
        )}
      </div>
    </section>
  );
}
