"use client";
import { useId, useState } from "react";
import { Cookie } from "lucide-react";
export function CookieConsentBanner({
  onConsent,
  className = "",
}: {
  onConsent?: (choice: { necessary: true; analytics: boolean }) => void;
  className?: string;
} = {}) {
  const [choice, setChoice] = useState<boolean | null>(null);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const id = useId();
  const confirm = (allow: boolean) => {
    setChoice(allow);
    onConsent?.({ necessary: true, analytics: allow });
  };
  if (choice !== null)
    return (
      <p role="status" className="rounded-lg border border-neutral-200 p-4 text-sm">
        {choice ? "すべてのCookieを許可しました。" : "必須Cookieのみを許可しました。"}
      </p>
    );
  return (
    <section
      aria-label="Cookieの利用設定"
      className={`w-full rounded-xl border border-neutral-200 bg-white p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <Cookie aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-neutral-500" />
        <div>
          <h3 className="text-sm font-semibold">Cookieの利用について</h3>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            サイトの動作に必要なCookieと、利用状況の分析用Cookieを使用します。このサンプルの選択は保存・送信されません。
          </p>
        </div>
      </div>
      {settings && (
        <div id={id} className="mt-4 space-y-3 rounded-lg bg-neutral-50 p-4 text-sm">
          <label className="flex items-center justify-between gap-3">
            必須Cookie
            <input type="checkbox" checked disabled className="size-4 accent-neutral-900" />
          </label>
          <label className="flex items-center justify-between gap-3">
            利用状況の分析
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="size-4 accent-neutral-900"
            />
          </label>
          <button
            type="button"
            onClick={() => confirm(analytics)}
            className="rounded text-blue-700 underline focus-visible:outline-2"
          >
            この設定で保存
          </button>
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => confirm(true)}
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          すべて許可
        </button>
        <button
          type="button"
          onClick={() => confirm(false)}
          className="rounded-lg border border-neutral-300 px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          必須のみ
        </button>
        <button
          type="button"
          aria-expanded={settings}
          aria-controls={settings ? id : undefined}
          onClick={() => setSettings(!settings)}
          className="rounded-lg px-4 py-2 text-sm underline focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          詳細設定
        </button>
      </div>
    </section>
  );
}
