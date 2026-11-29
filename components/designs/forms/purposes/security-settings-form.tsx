"use client";
import { useState } from "react";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { SelectInput } from "../selections/select-input";
import { FormFrame } from "../form-frame";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { selection } from "../form-rules";
export function SecuritySettingsForm(props: LocalFormProps = {}) {
  const [twoFactor, setTwoFactor] = useState(false);
  const schema = z.object({
    session: selection(["30", "60", "240"]),
    ...(twoFactor
      ? { otp: z.string().regex(/^123456$/, "テスト用コード123456を入力してください。") }
      : {}),
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="セキュリティ設定"
      description="設定変更のデモです。実際のアカウントには反映されません。"
      variant="sections"
    >
      <fieldset className="space-y-4 border-b border-neutral-200 pb-5">
        <legend className="mb-3 font-medium">二要素認証</legend>
        <label className="flex min-h-11 items-center justify-between gap-4 text-sm">
          <span>ログイン時に認証コードを要求する</span>
          <input
            type="checkbox"
            name="twoFactor"
            value="enabled"
            checked={twoFactor}
            onChange={(e) => setTwoFactor(e.target.checked)}
            className="size-5 accent-blue-700"
          />
        </label>
        {twoFactor && (
          <TextInput
            {...form.field("otp")}
            label="確認コード"
            description="テスト用コード：123456"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
          />
        )}
      </fieldset>
      <SelectInput
        {...form.field("session")}
        label="無操作時の自動ログアウト"
        required
        defaultValue="60"
        options={[
          { value: "30", label: "30分" },
          { value: "60", label: "1時間" },
          { value: "240", label: "4時間" },
        ]}
      />
      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input
          type="checkbox"
          name="loginNotice"
          value="enabled"
          defaultChecked
          className="size-4 accent-blue-700"
        />
        新しい端末からのログインを通知する
      </label>
    </FormFrame>
  );
}
