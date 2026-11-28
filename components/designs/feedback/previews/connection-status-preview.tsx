"use client";
import { ConnectionStatus } from "../connection-status";
import { useState } from "react";
export function ConnectionStatusPreview() {
  const [status, setStatus] = useState<"online" | "offline" | "connecting">("online");
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <ConnectionStatus status={status} />
      <select
        aria-label="接続状態"
        value={status}
        onChange={(e) => setStatus(e.target.value as typeof status)}
        className="block rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
      >
        <option value="online">オンライン</option>
        <option value="offline">オフライン</option>
        <option value="connecting">接続中</option>
      </select>
    </div>
  );
}
