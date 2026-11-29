"use client";

/**
 * progress-value.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

function progressValue(value: number | undefined, max = 100) {
  const maximum = Number.isFinite(max) && max > 0 ? max : 100;
  const current =
    value === undefined || !Number.isFinite(value)
      ? undefined
      : Math.max(0, Math.min(maximum, value));
  return {
    max: maximum,
    value: current,
    percent: current === undefined ? undefined : Math.round((current / maximum) * 100),
  };
}

export { progressValue };
