import Link from "next/link";
import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

export function ActionAlert({
  title = "メールアドレスを確認してください",
  message = "確認メールに記載されたリンクから、アドレスの確認を完了してください。",
  action = (
    <Link
      href="/categories/form"
      className="inline-block rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
    >
      メールアドレスの設定へ
    </Link>
  ),
  className = "",
}: { title?: ReactNode; message?: ReactNode; action?: ReactNode; className?: string } = {}) {
  return (
    <div
      role="status"
      className={`w-full rounded-lg border border-neutral-300 bg-white p-5 ${className}`}
    >
      <div className="flex gap-3">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-neutral-600" />
        <div>
          <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
          <div className="mt-2 text-sm leading-6 text-neutral-600">{message}</div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 pl-8">{action}</div>
    </div>
  );
}
