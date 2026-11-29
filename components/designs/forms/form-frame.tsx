"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { SuccessState } from "../feedback/success-state";
import { buttonClass, secondaryClass } from "./fields/field";
import type { LocalFormState, LocalFormProps } from "./use-local-form";
export function FormFrame({
  form,
  title,
  children,
  description,
  className = "",
  variant = "plain",
  submitLabel = "入力内容を確認",
  cancelLabel = "キャンセル",
  onCancel,
  footer,
  hideSubmit = false,
  onReviewEdit,
}: LocalFormProps & {
  form: LocalFormState;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  variant?: "plain" | "panel" | "sections";
  footer?: ReactNode;
  hideSubmit?: boolean;
  onReviewEdit?: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (form.phase !== "input") heading.current?.focus();
  }, [form.phase]);
  return (
    <section
      className={`mx-auto w-full max-w-2xl text-neutral-900 ${variant === "panel" ? "rounded-lg border border-neutral-200 bg-white p-5 sm:p-7" : variant === "sections" ? "border-t-4 border-neutral-900 bg-white py-6" : "bg-white"} ${className}`}
    >
      <header className="mb-6 space-y-2">
        <h2 ref={heading} tabIndex={-1} className="text-xl font-semibold outline-none">
          {form.phase === "review" ? "入力内容の確認" : title}
        </h2>
        {description && <p className="text-sm leading-6 text-neutral-600">{description}</p>}
      </header>
      {form.phase === "complete" && (
        <SuccessState
          title="デモの処理が完了しました"
          message="外部への送信・保存は行っていません。"
          action={
            <button type="button" className={secondaryClass} onClick={form.restart}>
              入力に戻る
            </button>
          }
        />
      )}
      <form
        {...form.formProps}
        hidden={form.phase === "complete"}
        className="space-y-6"
        aria-busy={form.pending}
      >
        <fieldset
          disabled={form.pending}
          hidden={form.phase === "review"}
          className="min-w-0 space-y-6"
        >
          {children}
        </fieldset>
        {form.phase === "review" && (
          <>
            <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
              {form.summary.map((entry, index) => (
                <div key={index} className="grid gap-2 py-4 text-sm sm:grid-cols-[10rem_1fr]">
                  <dt className="font-medium text-neutral-600">{entry.label}</dt>
                  <dd className="break-words whitespace-pre-wrap">{entry.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className={secondaryClass}
                onClick={() => {
                  form.edit();
                  onReviewEdit?.();
                  requestAnimationFrame(
                    () =>
                      form.ref.current &&
                      Array.from(
                        form.ref.current.querySelectorAll<HTMLElement>(
                          "input:not([type=hidden]),select,textarea",
                        ),
                      )
                        .find((el) => el.getClientRects().length)
                        ?.focus(),
                  );
                }}
              >
                修正する
              </button>
              <button
                type="button"
                disabled={form.pending}
                className={buttonClass}
                onClick={() => void form.finish()}
              >
                デモ送信を確定
              </button>
            </div>
          </>
        )}
        {form.phase !== "review" && !hideSubmit && (
          <div className="flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-5">
            <button type="submit" disabled={form.pending} className={buttonClass}>
              {form.pending ? "処理中…" : submitLabel}
            </button>
            {onCancel && (
              <button
                type="button"
                disabled={form.pending}
                className={secondaryClass}
                onClick={onCancel}
              >
                {cancelLabel}
              </button>
            )}
            {footer}
          </div>
        )}
        <div role="status" aria-atomic="true" className="text-sm text-red-700">
          {form.failure ||
            (Object.values(form.errors).some(Boolean) ? "入力内容を確認してください。" : "")}
        </div>
      </form>
    </section>
  );
}
