"use client";
import { CookieConsentBanner } from "../cookie-consent-banner";
import { useState } from "react";
export function CookieConsentBannerPreview() {
  const [key, setKey] = useState(0);
  return (
    <div className="relative isolate w-full space-y-4 p-4 sm:p-8">
      <CookieConsentBanner key={key} />
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setKey(key + 1)}
      >
        初期状態に戻す
      </button>
    </div>
  );
}
