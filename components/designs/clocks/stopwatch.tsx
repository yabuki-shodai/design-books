"use client";

import { useState, useEffect } from "react";

/**
 * ストップウォッチ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const padTime = (value: number) => {
  return value.toString().padStart(2, "0");
};

const formatElapsedTime = (elapsedMilliseconds: number) => {
  const totalSeconds = Math.floor(elapsedMilliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((elapsedMilliseconds % 1000) / 10);
  return `${padTime(minutes)}:${padTime(seconds)}.${padTime(centiseconds)}`;
};

const Stopwatch = () => {
  const [elapsedMilliseconds, setElapsedMilliseconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const timerId = window.setInterval(() => {
      setElapsedMilliseconds((current) => current + 10);
    }, 10);
    return () => {
      window.clearInterval(timerId);
    };
  }, [isRunning]);
  return (
    <div className="flex w-full flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-6 py-8">
      <p className="text-sm text-gray-500">経過時間</p>
      <p className="text-4xl font-semibold tracking-[0.14em] text-gray-900">
        {formatElapsedTime(elapsedMilliseconds)}
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setIsRunning((current) => !current)}
          className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
        >
          {isRunning ? "停止" : "開始"}
        </button>
        <button
          type="button"
          onClick={() => {
            setIsRunning(false);
            setElapsedMilliseconds(0);
          }}
          className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700"
        >
          リセット
        </button>
      </div>
    </div>
  );
};

export { Stopwatch };
export { Stopwatch as Example };
