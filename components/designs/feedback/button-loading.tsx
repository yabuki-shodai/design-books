import type { ButtonHTMLAttributes } from "react";
import { LoaderCircle } from "lucide-react";
import { MotionBoundary } from "./motion-boundary";
export function ButtonLoading({
  loading = false,
  children = "保存する",
  disabled,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <MotionBoundary className="inline-flex" enabled={loading}>
      <button
        {...props}
        type={props.type ?? "button"}
        disabled={disabled || loading}
        aria-busy={loading}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${className}`}
      >
        {loading && (
          <LoaderCircle aria-hidden="true" data-feedback-animate className="size-4 animate-spin" />
        )}
        {loading ? "処理中…" : children}
      </button>
    </MotionBoundary>
  );
}
