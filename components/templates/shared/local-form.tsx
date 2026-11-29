"use client";

import { useState } from "react";

export function LocalForm({ mode = "contact" }: { mode?: "contact" | "clinic" | "restaurant" }) {
  const [sent, setSent] = useState(false);
  const booking = mode !== "contact";
  const today = new Date().toLocaleDateString("sv-SE");
  return (
    <form
      className="pt-localForm"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <p className="pt-formNote">
        入力内容は外部に送信されません。
        {booking ? "実際の予約は確定しません。" : "この画面内で入力を確認できます。"}
      </p>
      <div className="pt-formGrid">
        <label>
          お名前（必須）
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            onChange={() => setSent(false)}
          />
        </label>
        <label>
          メールアドレス（必須）
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            onChange={() => setSent(false)}
          />
        </label>
        {booking && (
          <>
            <label>
              ご希望日（必須）
              <input name="date" type="date" min={today} required onChange={() => setSent(false)} />
            </label>
            <label>
              {mode === "clinic" ? "診療内容" : "ご利用人数"}
              <select name="type" onChange={() => setSent(false)}>
                {(mode === "clinic"
                  ? ["内科のご相談", "生活習慣病のご相談", "健康診断のご相談"]
                  : ["1名", "2名", "3名", "4名"]
                ).map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </>
        )}
      </div>
      <label>
        {booking ? "ご相談事項（任意）" : "お問い合わせ内容（必須）"}
        <textarea
          name="message"
          rows={4}
          required={!booking}
          maxLength={2000}
          onChange={() => setSent(false)}
        />
      </label>
      <button type="submit" className="pt-button">
        {booking ? "希望内容を確認する" : "入力内容を確認する"}
      </button>
      <p role="status" className="pt-formStatus">
        {sent
          ? `入力内容を確認しました。${booking ? "予約は確定していません。" : "送信は行っていません。"}`
          : ""}
      </p>
    </form>
  );
}
