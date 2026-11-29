"use client";

import { z } from "zod";
import { CircleCheck, Circle } from "lucide-react";

/**
 * password-requirements.tsx
 * React・TypeScript・Tailwind CSS を使用。追加の依存: zod, lucide-react。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type PasswordRequirementsProps = {
  id: string;
  value: string;
};

const passwordRequirements = {
  length: {
    label: "8文字以上72文字以下",
    message: "パスワードは8文字以上72文字以下である必要があります。",
  },
  uppercase: {
    label: "英大文字（A～Z）を1文字以上含む",
    message: "パスワードは英大文字（A～Z）を1文字以上含める必要があります。",
  },
  lowercase: {
    label: "英小文字（a～z）を1文字以上含む",
    message: "パスワードは英小文字（a～z）を1文字以上含める必要があります。",
  },
  number: {
    label: "数字（0～9）を1文字以上含む",
    message: "パスワードは数字（0～9）を1文字以上含める必要があります。",
  },
  symbol: {
    label: "半角記号を1文字以上含む",
    message: "パスワードは半角記号を1文字以上含める必要があります。",
  },
  space: {
    label: "スペースを含まない",
    message: "パスワードにスペースを含めることはできません。",
  },
  japanese: {
    label: "日本語を含まない",
    message: "パスワードに日本語を含めることはできません。",
  },
};

const passwordSchema = z
  .string()
  .min(8, { message: passwordRequirements.length.message })
  .max(72, { message: passwordRequirements.length.message })
  .regex(/[A-Z]/, { message: passwordRequirements.uppercase.message })
  .regex(/[a-z]/, { message: passwordRequirements.lowercase.message })
  .regex(/[0-9]/, { message: passwordRequirements.number.message })
  .regex(/[\u0021-\u002F\u003A-\u0040\u005B-\u0060\u007B-\u007E]/, {
    message: passwordRequirements.symbol.message,
  })
  .refine((value) => !/[ \u3000]/.test(value), {
    message: passwordRequirements.space.message,
  })
  .refine(
    (value) =>
      !/[\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script=Han}]/u.test(value),
    { message: passwordRequirements.japanese.message },
  );

function PasswordRequirements({ id, value }: PasswordRequirementsProps) {
  const result = passwordSchema.safeParse(value);
  const errors = result.success ? [] : result.error.issues.map(({ message }) => message);
  return (
    <ul id={id} aria-label="パスワードの条件" className="mt-2 flex flex-col gap-1 text-sm">
      {Object.entries(passwordRequirements).map(([key, { label, message }]) => {
        const satisfied = value.length > 0 && !errors.includes(message);
        const Icon = satisfied ? CircleCheck : Circle;
        return (
          <li
            key={key}
            className={`flex items-start gap-2 ${satisfied ? "text-emerald-700" : "text-gray-500"}`}
          >
            <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <span className="sr-only">
                {satisfied ? "満たしています：" : "満たしていません："}
              </span>
              {label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export { PasswordRequirements };
