"use client";

/**
 * clock-utils.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

const padTime = (value: number) => {
  return value.toString().padStart(2, "0");
};

const formatTime = (date: Date) => {
  return `${padTime(date.getHours())}:${padTime(date.getMinutes())}:${padTime(date.getSeconds())}`;
};

const formatMinutesAndSeconds = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${padTime(minutes)}:${padTime(seconds)}`;
};

export { padTime };
export { formatTime };
export { formatMinutesAndSeconds };
