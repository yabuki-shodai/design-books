"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { useState } from "react";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { SelectInput } from "../selections/select-input";
import { PhoneInput } from "../fields/phone-input";
import { AttachmentInput } from "../uploads/attachment-input";
import { text, email, phone, selection } from "../form-rules";
export function JobApplicationForm(props: LocalFormProps = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const schema = z
    .object({
      name: text("お名前"),
      email,
      phone,
      position: selection(["designer", "engineer", "sales"]),
      motivation: text("志望理由", 2000),
    })
    .superRefine((_, ctx) => {
      if (!files.length)
        ctx.addIssue({
          code: "custom",
          path: ["resume"],
          message: "テスト用の応募書類を選択してください。",
        });
    });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="求人への応募"
      variant="sections"
      submitLabel="応募内容を確認"
    >
      <p className="text-xs text-neutral-600">架空の情報とテスト用の応募書類を使用してください。</p>
      <SelectInput
        {...form.field("position")}
        label="応募職種"
        required
        options={[
          { value: "designer", label: "プロダクトデザイナー" },
          { value: "engineer", label: "ソフトウェアエンジニア" },
          { value: "sales", label: "営業" },
        ]}
      />
      <TextInput {...form.field("name")} label="お名前" required />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
        <PhoneInput {...form.field("phone")} label="電話番号" required />
      </div>
      <Textarea {...form.field("motivation")} label="志望理由" required />
      <AttachmentInput
        name="resume"
        label="応募書類（テスト用）"
        accept=".pdf"
        required
        maxFiles={2}
        onFileSelect={setFiles}
        error={form.errors.resume}
      />
    </FormFrame>
  );
}
