import { z } from "zod";
import { passwordSchema } from "./password-schema";

const requiredText = (label: string, max = 100) =>
  z
    .string()
    .trim()
    .min(1, `${label}を入力してください。`)
    .max(max, `${label}は${max}文字以内で入力してください。`);

const emailSchema = requiredText("メールアドレス", 254).email(
  "メールアドレスの形式を確認してください。",
);
const agreementSchema = z
  .boolean()
  .refine((value) => value, "利用規約とプライバシーポリシーへの同意が必要です。");

export const codeLoginSchema = z.object({ email: emailSchema });
export const loginSchema = codeLoginSchema.extend({
  password: z.string().min(1, "パスワードを入力してください。"),
});
export const loginWithPasswordRequirementsSchema = codeLoginSchema.extend({
  password: passwordSchema,
});

const signupFields = {
  email: emailSchema,
  password: passwordSchema,
  passwordConfirmation: z.string().min(1, "確認用パスワードを入力してください。"),
  agreement: agreementSchema,
};
const passwordMatches = (value: { password: string; passwordConfirmation: string }) =>
  value.password === value.passwordConfirmation;
const confirmationError = {
  message: "パスワードが一致しません。",
  path: ["passwordConfirmation"],
};

export const signupWithGoogleSchema = z
  .object(signupFields)
  .refine(passwordMatches, confirmationError);
export const signupSchema = z
  .object({
    ...signupFields,
    lastName: requiredText("姓", 50),
    firstName: requiredText("名", 50),
  })
  .refine(passwordMatches, confirmationError);
export const simpleSignupSchema = z.object({
  nickname: requiredText("ニックネーム", 50),
  email: emailSchema,
  password: passwordSchema,
});

export const contactSchema = z.object({
  name: requiredText("お名前"),
  company: z.string().trim().max(100, "会社名は100文字以内で入力してください。"),
  email: emailSchema,
  category: z.enum(["サービスについて", "料金について", "不具合について", "その他"], {
    error: "お問い合わせ種別を選択してください。",
  }),
  message: requiredText("お問い合わせ内容", 5000),
});

const blogFields = {
  title: z.string().trim().max(200, "タイトルは200文字以内で入力してください。"),
  category: z.enum(["お知らせ", "開発メモ", "イベント", "運営より"], {
    error: "カテゴリを選択してください。",
  }),
  status: z.enum(["公開", "下書き", "限定公開"], { error: "公開設定を選択してください。" }),
  summary: z.string().trim().max(500, "概要は500文字以内で入力してください。"),
  body: z.string().trim().max(50000, "本文は50000文字以内で入力してください。"),
};
export const blogPostDraftSchema = z.object(blogFields);
export const blogPostSchema = blogPostDraftSchema.extend({
  title: requiredText("タイトル", 200),
  body: requiredText("本文", 50000),
});

function parseLocalDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : null;
}

export const reservationSchema = z
  .object({
    date: z
      .string()
      .refine((value) => parseLocalDate(value) !== null, "予約日を正しく入力してください。"),
    time: z.enum(["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"], {
      error: "予約時間を選択してください。",
    }),
    guests: z.enum(["1名", "2名", "3名", "4名", "5名以上"], { error: "人数を選択してください。" }),
    name: requiredText("お名前"),
    phone: requiredText("電話番号", 30).refine((value) => {
      const normalized = value.replace(/[ ()-]/g, "");
      return /^0\d{9,10}$/.test(normalized) || /^\+[1-9]\d{7,14}$/.test(normalized);
    }, "電話番号を正しく入力してください。"),
    email: emailSchema,
    request: z.string().trim().max(1000, "ご要望は1000文字以内で入力してください。"),
  })
  .superRefine((value, context) => {
    const date = parseLocalDate(value.date);
    if (!date) return;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (date < today) {
      context.addIssue({
        code: "custom",
        path: ["date"],
        message: "予約日は今日以降の日付を選択してください。",
      });
      return;
    }
    const [hours, minutes] = value.time.split(":").map(Number);
    date.setHours(hours, minutes);
    if (date <= now) {
      context.addIssue({
        code: "custom",
        path: ["time"],
        message: "現在より後の予約時間を選択してください。",
      });
    }
  });
