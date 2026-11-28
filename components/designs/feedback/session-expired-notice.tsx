import Link from "next/link";
import { TimerOff } from "lucide-react";
import type { ReactNode } from "react";
export function SessionExpiredNotice({
  message = "安全のためログアウトしました。続けるには再度ログインしてください。",
  action,
  className = "",
}: { message?: ReactNode; action?: ReactNode; className?: string } = {}) {
  return (
    <section
      role="alert"
      className={`w-full rounded-xl border border-amber-200 bg-amber-50 p-5 ${className}`}
    >
      <div className="flex items-center gap-2">
        <TimerOff aria-hidden="true" className="size-5 text-amber-800" />
        <h3 className="text-sm font-semibold">セッションの有効期限が切れました</h3>
      </div>
      <div className="mt-2 text-sm leading-6 text-neutral-600">{message}</div>
      <div className="mt-4">
        {action ?? (
          <Link
            href="/categories/form"
            className="inline-flex rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            ログイン画面へ
          </Link>
        )}
      </div>
    </section>
  );
}
