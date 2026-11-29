"use client";

import { type ReactNode, useRef, useState, type RefObject, useEffect } from "react";
import { CircleCheck, CircleX, TriangleAlert, Info, X } from "lucide-react";

/**
 * トースト通知
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type Position = "top-right" | "top-left" | "bottom-right" | "bottom-left";

function useFeedbackActivity(ref: RefObject<HTMLElement | null>, enabled = true) {
  const [state, setState] = useState({ visible: false, reduced: true });
  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node || node.closest("[inert]")) return;
    let intersecting = false;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setState({
        visible: intersecting && document.visibilityState === "visible",
        reduced: media.matches,
      });
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", update);
    };
  }, [ref, enabled]);
  return { visible: enabled && state.visible, reduced: state.reduced };
}

function useDismissTimer(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  duration: number,
  dismiss: () => void,
  paused = false,
) {
  const activity = useFeedbackActivity(ref, open && duration > 0);
  const remaining = useRef(duration);
  const callback = useRef(dismiss);
  useEffect(() => {
    callback.current = dismiss;
  }, [dismiss]);
  useEffect(() => {
    remaining.current = Math.max(0, duration);
  }, [open, duration]);
  useEffect(() => {
    if (!open || duration <= 0 || paused || !activity.visible) return;
    const start = performance.now();
    const timer = window.setTimeout(() => callback.current(), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [open, duration, paused, activity.visible]);
}

const positionClass: Record<Position, string> = {
  "top-right": "top-3 right-3",
  "top-left": "top-3 left-3",
  "bottom-right": "bottom-3 right-3",
  "bottom-left": "bottom-3 left-3",
};

function ToastNotification({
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

function ToastNotificationPreview() {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState(0);
  const [position, setPosition] = useState<
    "bottom-right" | "top-right" | "bottom-left" | "top-left"
  >("bottom-right");
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="relative min-h-72 rounded-xl border border-dashed border-neutral-200 p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
            onClick={() => {
              setKey(key + 1);
              setOpen(true);
            }}
          >
            通知を表示
          </button>
          <select
            aria-label="通知の表示位置"
            value={position}
            onChange={(e) => setPosition(e.target.value as typeof position)}
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
          >
            <option value="bottom-right">右下</option>
            <option value="top-right">右上</option>
            <option value="bottom-left">左下</option>
            <option value="top-left">左上</option>
          </select>
        </div>
        <ToastNotification
          key={key}
          open={open}
          position={position}
          message="サンプルの通知を表示しました。"
          onClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
}

export { ToastNotification };
export { ToastNotificationPreview as Example };
