"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { useState } from "react";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { SelectInput } from "../selections/select-input";
import { CurrencyInput } from "../fields/currency-input";
import { DateInput } from "../fields/date-input";
import { AttachmentInput } from "../uploads/attachment-input";
import { text, amount, date, selection } from "../form-rules";
export function ExpenseForm(props: LocalFormProps = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const schema = z
    .object({
      expenseDate: date,
      category: selection(["travel", "supplies", "meeting"]),
      amount,
      payee: text("支払先"),
      purpose: text("利用目的", 1000),
    })
    .superRefine((_, ctx) => {
      if (!files.length)
        ctx.addIssue({
          code: "custom",
          path: ["receipt"],
          message: "テスト用の領収書を選択してください。",
        });
    });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="経費の申請"
      variant="sections"
      submitLabel="申請内容を確認"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <DateInput {...form.field("expenseDate")} label="利用日" required />
        <SelectInput
          {...form.field("category")}
          label="経費区分"
          required
          options={[
            { value: "travel", label: "交通費" },
            { value: "supplies", label: "消耗品費" },
            { value: "meeting", label: "会議費" },
          ]}
        />
        <CurrencyInput name="amount" label="金額（税込）" required error={form.errors.amount} />
        <TextInput {...form.field("payee")} label="支払先" required />
      </div>
      <Textarea {...form.field("purpose")} label="利用目的" required />
      <AttachmentInput
        name="receipt"
        label="領収書（テスト用）"
        accept=".pdf,.png,.jpg,.jpeg"
        required
        maxFiles={3}
        onFileSelect={setFiles}
        error={form.errors.receipt}
      />
    </FormFrame>
  );
}
