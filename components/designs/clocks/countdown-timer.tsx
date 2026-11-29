"use client";

import { useState, useEffect } from "react";

/**
 * カウントダウンタイマー
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const INITIAL_SECONDS = 5 * 60;

const padTime = (value: number) => {
  return value.toString().padStart(2, "0");
};

const formatMinutesAndSeconds = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${padTime(minutes)}:${padTime(seconds)}`;
};

const CountdownTimer = () => {
  const [remainingSeconds, setRemainingSeconds] = useState(INITIAL_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  useEffect(() => {
    if (!isRunning || remainingSeconds === 0) {
      return;
    }
    const timerId = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timerId);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => {
      window.clearInterval(timerId);
    };
  }, [isRunning, remainingSeconds]);
  return (
    <div className="flex w-full flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-6 py-8">
      <p className="text-sm text-gray-500">残り時間</p>
      <p className="text-4xl font-semibold tracking-[0.14em] text-gray-900">
        {formatMinutesAndSeconds(remainingSeconds)}
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setIsRunning((current) => !current)}
          className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white"
        >
          {isRunning ? "一時停止" : "開始"}
        </button>
        <button
          type="button"
          onClick={() => {
            setIsRunning(false);
            setRemainingSeconds(INITIAL_SECONDS);
          }}
          className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700"
        >
          リセット
        </button>
      </div>
    </div>
  );
};

export { CountdownTimer };
export { CountdownTimer as Example };
