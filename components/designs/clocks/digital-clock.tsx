"use client";

import { useState, useEffect } from "react";

/**
 * デジタル時計
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const padTime = (value: number) => {
  return value.toString().padStart(2, "0");
};

const formatTime = (date: Date) => {
  return `${padTime(date.getHours())}:${padTime(date.getMinutes())}:${padTime(date.getSeconds())}`;
};

const DigitalClock = () => {
  const [currentTime, setCurrentTime] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState<string | null>(null);
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(formatTime(now));
      setCurrentDate(
        new Intl.DateTimeFormat("ja-JP", {
          year: "numeric",
          month: "long",
          day: "numeric",
          weekday: "short",
        }).format(now),
      );
    };
    updateClock();
    const timerId = window.setInterval(updateClock, 1000);
    return () => {
      window.clearInterval(timerId);
    };
  }, []);
  return (
    <div className="flex w-full flex-col items-center rounded-xl border border-gray-200 bg-white px-6 py-8 text-center">
      <p className="text-xs tracking-[0.12em] text-gray-500">DIGITAL CLOCK</p>
      <p className="mt-3 text-4xl font-semibold tracking-[0.18em] text-gray-900">
        {currentTime ?? "--:--:--"}
      </p>
      <p className="mt-2 text-sm text-gray-500">{currentDate ?? "----年--月--日"}</p>
    </div>
  );
};

export { DigitalClock };
export { DigitalClock as Example };
