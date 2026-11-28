"use client";
import { SessionExpiredNotice } from "../session-expired-notice";
import { useState } from "react";
export function SessionExpiredNoticePreview() {
  const [login, setLogin] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {login ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-4 rounded-xl border border-neutral-200 p-5"
        >
          <label className="block text-sm">
            メールアドレス
            <input
              type="email"
              autoComplete="email"
              required
              className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
            />
          </label>
          <label className="block text-sm">
            パスワード
            <input
              type="password"
              autoComplete="current-password"
              required
              minLength={8}
              className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
            />
          </label>
          <button
            type="submit"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
          >
            入力内容を確認
          </button>
          {submitted && (
            <p role="status" className="text-sm text-neutral-600">
              入力を確認しました。このサンプルでは認証は行いません。
            </p>
          )}
          <button
            type="button"
            className="block text-sm underline"
            onClick={() => {
              setLogin(false);
              setSubmitted(false);
            }}
          >
            通知に戻る
          </button>
        </form>
      ) : (
        <SessionExpiredNotice
          action={
            <button
              type="button"
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
              onClick={() => setLogin(true)}
            >
              ログイン画面へ
            </button>
          }
        />
      )}
    </div>
  );
}
