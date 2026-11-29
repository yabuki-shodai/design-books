"use client";

import { useState, useEffect } from "react";

/**
 * アナログ時計
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const padTime = (value: number) => {
  return value.toString().padStart(2, "0");
};

const AnalogClock = () => {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  useEffect(() => {
    const updateClock = () => {
      setCurrentTime(new Date());
    };
    updateClock();
    const timerId = window.setInterval(updateClock, 1000);
    return () => {
      window.clearInterval(timerId);
    };
  }, []);
  const hours = currentTime?.getHours() ?? 0;
  const minutes = currentTime?.getMinutes() ?? 0;
  const seconds = currentTime?.getSeconds() ?? 0;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const secondAngle = seconds * 6;
  return (
    <div className="flex w-full flex-col items-center gap-4 py-3">
      <div className="relative h-56 w-56 rounded-full border-4 border-gray-200 bg-white shadow-sm">
        <span
          className="absolute left-1/2 top-1/2 h-14 w-1.5 origin-bottom rounded-full bg-gray-800"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${hourAngle}deg)` }}
        />
        <span
          className="absolute left-1/2 top-1/2 h-[4.5rem] w-1 origin-bottom rounded-full bg-gray-500"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${minuteAngle}deg)` }}
        />
        <span
          className="absolute left-1/2 top-1/2 h-[5rem] w-0.5 origin-bottom rounded-full bg-rose-500"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${secondAngle}deg)` }}
        />
        <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-800" />
      </div>

      <p className="text-sm text-gray-500">
        {`${padTime(hours)}:${padTime(minutes)}:${padTime(seconds)}`}
      </p>
    </div>
  );
};

export { AnalogClock };
export { AnalogClock as Example };
