"use client";
import { PasswordStrength } from "../password-strength";
import { useState } from "react";
export function PasswordStrengthPreview() {
  const [value, setValue] = useState("");
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <label className="block text-sm">
        パスワード
        <input
          type="password"
          autoComplete="new-password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
        />
      </label>
      <PasswordStrength value={value} />
    </div>
  );
}
