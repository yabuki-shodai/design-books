"use client";

import { useState, type ReactNode, type ComponentProps, useId, type FormEvent } from "react";
import { Check } from "lucide-react";

/**
 * メールマガジン
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BannerBaseProps = {
  title: string;
  description?: string;
  label?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
};

type DynamicProps = BannerBaseProps & {
  href?: string;
  ctaLabel?: string;
  className?: string;
};

function BannerFrame({
  children,
  className = "",
  ...sectionProps
}: {
  children: ReactNode;
} & Omit<ComponentProps<"section">, "children" | "className"> & {
    className?: string;
  }) {
  return (
    <section {...sectionProps} className={`w-full ${className}`}>
      {children}
    </section>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function NewsletterBanner({
  title,
  description,
  className = "",
  onSubscribe,
}: DynamicProps & {
  onSubscribe?: (email: string) => void | Promise<void>;
}) {
  const emailId = useId();
  const [failure, setFailure] = useState("");
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (pending || !form.reportValidity()) return;
    setPending(true);
    setFailure("");
    try {
      await onSubscribe?.(String(new FormData(form).get("email")));
      setSubmitted(true);
    } catch {
      setFailure("登録できませんでした。もう一度お試しください。");
    } finally {
      setPending(false);
    }
  };
  return (
    <BannerFrame
      className={`grid gap-5 bg-[#e8f0f2] px-5 py-6 text-[#233e49] sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#496b78]">月1回のメールマガジン</p>
        <h2 className="mt-1 text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#536b73]">{description}</p>}
      </div>
      <form onSubmit={submit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor={emailId}>
          メールアドレス
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          required
          placeholder="メールアドレス"
          className="h-11 min-w-0 flex-1 border border-[#a5bdc5] bg-white px-3 text-sm focus-visible:outline-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center gap-2 bg-[#365f6c] px-4 text-sm font-semibold text-white hover:bg-[#294d58] focus-visible:outline-2"
        >
          {submitted ? <Check aria-hidden="true" className="size-4" /> : null}
          {pending
            ? "処理中…"
            : submitted
              ? onSubscribe
                ? "登録しました"
                : "入力を確認しました"
              : "登録する"}
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {failure ||
            (submitted
              ? onSubscribe
                ? "登録を受け付けました。"
                : "入力内容を確認しました。"
              : "")}
        </span>
      </form>
    </BannerFrame>
  );
}

function NewsletterBannerExample() {
  return (
    <NewsletterBanner
      {...{
        title: "暮らしに役立つ情報をお届けします",
        description: "新着記事やイベント案内を月1回メールでご案内します。",
      }}
    />
  );
}

export { NewsletterBanner };
export { NewsletterBannerExample as Example };
