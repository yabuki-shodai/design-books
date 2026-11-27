"use client";

import { useRef, useState, type ReactNode } from "react";
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react";
import { useDismissTimer } from "./use-dismiss-timer";

type Position = "top-right" | "top-left" | "bottom-right" | "bottom-left";
const positionClass: Record<Position, string> = {
  "top-right": "top-3 right-3",
  "top-left": "top-3 left-3",
  "bottom-right": "bottom-3 right-3",
  "bottom-left": "bottom-3 left-3",
};

export function ToastNotification({
  open = false,
  message = "変更内容を保存しました。",
  tone = "success",
  position = "bottom-right",
  duration = 6000,
  onClose,
  dismissible = true,
  className = "",
}: {
  open?: boolean;
  message?: ReactNode;
  tone?: "success" | "error" | "warning" | "info";
  position?: Position;
  duration?: number;
  onClose?: () => void;
  dismissible?: boolean;
  className?: string;
} = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false),
    [focused, setFocused] = useState(false);
  const important = tone === "error" || tone === "warning";
  useDismissTimer(
    ref,
    open && !!onClose,
    important ? 0 : duration,
    () => onClose?.(),
    hovered || focused,
  );
  if (!open) return null;
  const Icon = { success: CircleCheck, error: CircleX, warning: TriangleAlert, info: Info }[tone];
  return (
    <div
      ref={ref}
      role={important ? "alert" : "status"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      className={`absolute z-10 flex max-w-[calc(100%-1.5rem)] items-start gap-3 rounded-lg border border-neutral-200 bg-white p-4 text-sm shadow-md ${positionClass[position]} ${className}`}
    >
      <Icon
        aria-hidden="true"
        className={`mt-0.5 size-5 shrink-0 ${tone === "error" ? "text-red-700" : tone === "warning" ? "text-amber-700" : tone === "success" ? "text-emerald-700" : "text-sky-700"}`}
      />
      <div className="min-w-0 flex-1 leading-6">{message}</div>
      {dismissible && onClose && (
        <button
          type="button"
          aria-label="通知を閉じる"
          onClick={onClose}
          className="rounded p-1 text-neutral-500 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}
