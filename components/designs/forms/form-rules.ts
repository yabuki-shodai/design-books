import { z } from "zod";
import { passwordSchema } from "@/utils/validation-schemers/password-schema";
import { graphemeCount } from "@/utils/validation-schemers/grapheme-count";
export const text = (label: string, max = 200) =>
  z
    .string({ error: `${label}を入力してください。` })
    .trim()
    .min(1, `${label}を入力してください。`)
    .refine((value) => graphemeCount(value) <= max, `${label}は${max}文字以内で入力してください。`);
export const optionalText = z
  .string()
  .refine((value) => graphemeCount(value) <= 2000, "2000文字以内で入力してください。")
  .optional();
export const email = text("メールアドレス", 254).email("メールアドレスの形式を確認してください。");
export const phone = text("電話番号")
  .regex(/^0[0-9()-]{9,14}$/, "電話番号は0から始まる10〜11桁で入力してください。")
  .refine(
    (v) => /^0\d{9,10}$/.test(v.replace(/[()-]/g, "")),
    "電話番号は10〜11桁で入力してください。",
  );
export const postal = text("郵便番号").regex(/^\d{3}-?\d{4}$/, "郵便番号は7桁で入力してください。");
export const amount = z.coerce
  .number({ error: "金額を入力してください。" })
  .min(1, "金額は1円以上で入力してください。")
  .max(100000000, "金額は1億円以下で入力してください。");
export const addressShape = {
  postalCode: postal,
  prefecture: text("都道府県"),
  city: text("市区町村"),
  street: text("番地"),
  building: optionalText,
};
export const passwordShape = { password: passwordSchema, confirmation: text("確認用パスワード") };
export const passwordMatch = (data: { password: string; confirmation: string }) =>
  data.password === data.confirmation;
export const matchError = { path: ["confirmation"], message: "パスワードが一致しません。" };
export const date = text("日付").refine((v) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00`);
  return (
    !Number.isNaN(d.getTime()) &&
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` ===
      v
  );
}, "有効な日付を入力してください。");
export const selection = (values: readonly string[]) =>
  z
    .string({ error: "選択肢から選んでください。" })
    .refine((v) => values.includes(v), "選択肢から選んでください。");
