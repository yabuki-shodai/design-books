"use client";

import { useState, type ReactNode, type ComponentProps, useEffect } from "react";

/**
 * 終了カウントダウン
 * React・TypeScript・Tailwind CSS を使用。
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

type BannerActionProps = {
  href: string;
  label: string;
  className?: string;
};

function BannerAction({ href, label, className = "" }: BannerActionProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border border-current px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      {label}
      <span aria-hidden="true">→</span>
    </a>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function TimePart({ value, label }: { value: number; label: string }) {
  return (
    <span className="text-xl font-bold">
      {String(value).padStart(2, "0")}
      <span className="ml-1 text-xs font-normal">{label}</span>
    </span>
  );
}

function CountdownBanner({
  title,
  description,
  endDate,
  href,
  ctaLabel,
  className = "",
}: DynamicProps & {
  endDate: string;
}) {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const target = Date.parse(endDate);
    let timer: number | undefined;
    const clear = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const update = () => {
      clear();
      const ms = Number.isFinite(target) ? Math.max(0, target - Date.now()) : 0;
      setRemaining(ms);
      if (ms > 0 && document.visibilityState === "visible") timer = window.setTimeout(update, 1000);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") update();
      else clear();
    };
    update();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clear();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [endDate]);
  const seconds = remaining === null ? null : Math.floor(remaining / 1000);
  const parts =
    seconds === null
      ? null
      : {
          days: Math.floor(seconds / 86400),
          hours: Math.floor((seconds % 86400) / 3600),
          minutes: Math.floor((seconds % 3600) / 60),
          seconds: seconds % 60,
        };
  return (
    <BannerFrame
      className={`grid gap-4 bg-[#283d4b] px-5 py-6 text-white sm:grid-cols-[1fr_auto_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#d6bb7c]">受付終了まで</p>
        <h2 className="mt-1 text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-white/80">{description}</p>}
      </div>
      <div aria-live="off" className="flex items-baseline gap-2 font-mono tabular-nums">
        {parts ? (
          seconds === 0 ? (
            <span className="text-sm font-semibold">受付終了</span>
          ) : (
            <>
              <TimePart value={parts.days} label="日" />
              <TimePart value={parts.hours} label="時間" />
              <TimePart value={parts.minutes} label="分" />
              <TimePart value={parts.seconds} label="秒" />
            </>
          )
        ) : (
          <span className="text-sm">残り時間を確認中</span>
        )}
      </div>
      {href && ctaLabel && (
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white text-white hover:bg-white/10"
        />
      )}
    </BannerFrame>
  );
}

const href = "/categories/banner";

function CountdownBannerExample() {
  return (
    <CountdownBanner
      {...{
        title: "秋講座の早期申込",
        description: "受付終了後は通常料金でのご案内となります。",
        endDate: "2027-01-01T00:00:00+09:00",
        href,
        ctaLabel: "講座内容を見る",
      }}
    />
  );
}

export { CountdownBanner };
export { CountdownBannerExample as Example };
