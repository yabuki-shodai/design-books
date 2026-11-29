"use client";

import { type ReactNode, useState, useId, useRef, useEffect } from "react";
import { CircleHelp, X } from "lucide-react";
import Link from "next/link";

/**
 * 補足情報ポップオーバー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function HelpPopover({
  label = "公開設定について",
  title = "公開範囲",
  children,
  className = "",
}: {
  label?: string;
  title?: string;
  children?: ReactNode;
  className?: string;
} = {}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div ref={ref} className={`relative inline-flex ${className}`}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <CircleHelp aria-hidden="true" className="size-4" />
        {label}
      </button>
      {open && (
        <section
          id={id}
          aria-labelledby={`${id}-title`}
          className="absolute left-0 top-full z-10 mt-2 w-72 max-w-[75vw] rounded-xl border border-neutral-200 bg-white p-4 shadow-md"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 id={`${id}-title`} className="text-sm font-semibold">
              {title}
            </h3>
            <button
              type="button"
              aria-label="補足情報を閉じる"
              onClick={() => {
                setOpen(false);
                trigger.current?.focus();
              }}
              className="rounded p-1 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
          <div className="mt-2 text-sm leading-6 text-neutral-600">
            {children ?? (
              <>
                公開範囲はあとから変更できます。
                <Link
                  href="/categories/form"
                  className="mt-2 block text-blue-700 underline focus-visible:outline-2"
                >
                  設定方法を見る
                </Link>
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

function HelpPopoverPreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="min-h-72">
        <HelpPopover />
      </div>
    </div>
  );
}

export { HelpPopover };
export { HelpPopoverPreview as Example };
