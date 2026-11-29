"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { SelectInput } from "../selections/select-input";
import { email, selection } from "../form-rules";
export function AccountSettingsForm(props: LocalFormProps = {}) {
  const schema = z.object({
    email,
    language: selection(["ja", "en"]),
    timezone: selection(["Asia/Tokyo", "UTC"]),
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="アカウント設定" variant="sections">
      <TextInput
        label="アカウントID"
        value="sample-account-001"
        readOnly
        description="アカウントIDは変更できません。"
      />
      <TextInput {...form.field("email")} label="連絡用メールアドレス" type="email" required />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectInput
          {...form.field("language")}
          label="表示言語"
          required
          options={[
            { value: "ja", label: "日本語" },
            { value: "en", label: "English" },
          ]}
        />
        <SelectInput
          {...form.field("timezone")}
          label="タイムゾーン"
          required
          options={[
            { value: "Asia/Tokyo", label: "日本標準時（UTC+9）" },
            { value: "UTC", label: "協定世界時（UTC）" },
          ]}
        />
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input
          type="checkbox"
          name="notifications"
          defaultChecked
          className="size-4 accent-blue-700"
        />
        サービスからのお知らせを受け取る
      </label>
    </FormFrame>
  );
}
