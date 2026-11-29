"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { AvatarUpload } from "../uploads/avatar-upload";
import { text, email, optionalText } from "../form-rules";
export function ProfileEditForm(props: LocalFormProps = {}) {
  const schema = z.object({
    displayName: text("表示名", 40),
    email,
    website: z.union([z.literal(""), z.url("URLの形式を確認してください。")]),
    bio: optionalText,
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="プロフィールの編集" submitLabel="変更内容を確認">
      <AvatarUpload />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput {...form.field("displayName")} label="表示名" required />
        <TextInput
          {...form.field("email")}
          label="メールアドレス"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      <TextInput
        {...form.field("website")}
        label="Webサイト（任意）"
        type="url"
        placeholder="https://example.com"
      />
      <Textarea {...form.field("bio")} label="自己紹介（任意）" />
    </FormFrame>
  );
}
