"use client";

import { z } from "zod";

/**
 * form-rules.ts
 * React・TypeScript・Tailwind CSS を使用。追加の依存: zod。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

const segmenter = new Intl.Segmenter("ja", { granularity: "grapheme" });

function graphemeCount(text: string) {
  return Array.from(segmenter.segment(text)).length;
}

const text = (label: string, max = 200) =>
  z
    .string({ error: `${label}を入力してください。` })
    .trim()
    .min(1, `${label}を入力してください。`)
    .refine((value) => graphemeCount(value) <= max, `${label}は${max}文字以内で入力してください。`);

const optionalText = z
  .string()
  .refine((value) => graphemeCount(value) <= 2000, "2000文字以内で入力してください。")
  .optional();

const email = text("メールアドレス", 254).email("メールアドレスの形式を確認してください。");

const phone = text("電話番号")
  .regex(/^0[0-9()-]{9,14}$/, "電話番号は0から始まる10〜11桁で入力してください。")
  .refine(
    (v) => /^0\d{9,10}$/.test(v.replace(/[()-]/g, "")),
    "電話番号は10〜11桁で入力してください。",
  );

const postal = text("郵便番号").regex(/^\d{3}-?\d{4}$/, "郵便番号は7桁で入力してください。");

const amount = z.coerce
  .number({ error: "金額を入力してください。" })
  .min(1, "金額は1円以上で入力してください。")
  .max(100000000, "金額は1億円以下で入力してください。");

const addressShape = {
  postalCode: postal,
  prefecture: text("都道府県"),
  city: text("市区町村"),
  street: text("番地"),
  building: optionalText,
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

const passwordShape = { password: passwordSchema, confirmation: text("確認用パスワード") };

const passwordMatch = (data: { password: string; confirmation: string }) =>
  data.password === data.confirmation;

const matchError = { path: ["confirmation"], message: "パスワードが一致しません。" };

const date = text("日付").refine((v) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00`);
  return (
    !Number.isNaN(d.getTime()) &&
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` ===
      v
  );
}, "有効な日付を入力してください。");

const selection = (values: readonly string[]) =>
  z
    .string({ error: "選択肢から選んでください。" })
    .refine((v) => values.includes(v), "選択肢から選んでください。");

export { text };
export { optionalText };
export { email };
export { phone };
export { postal };
export { amount };
export { addressShape };
export { passwordShape };
export { passwordMatch };
export { matchError };
export { date };
export { selection };
