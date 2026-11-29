"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { SelectInput } from "../selections/select-input";
import { CurrencyInput } from "../fields/currency-input";
import { DateInput } from "../fields/date-input";
import { AttachmentInput } from "../uploads/attachment-input";
import { text, email, amount, date, selection } from "../form-rules";
export function EstimateRequestForm(props: LocalFormProps = {}) {
  const schema = z.object({
    company: text("会社名"),
    email,
    service: selection(["web", "app", "design"]),
    budget: amount,
    deadline: date,
    details: text("ご依頼内容", 2000),
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="見積もり依頼" variant="sections">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput {...form.field("company")} label="会社名" required />
        <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
      </div>
      <SelectInput
        {...form.field("service")}
        label="ご依頼の種類"
        required
        options={[
          { value: "web", label: "Webサイト制作" },
          { value: "app", label: "アプリ開発" },
          { value: "design", label: "デザイン制作" },
        ]}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <CurrencyInput name="budget" label="ご予算（税込）" error={form.errors.budget} required />
        <DateInput {...form.field("deadline")} label="ご希望の納期" required />
      </div>
      <Textarea {...form.field("details")} label="ご依頼内容" required />
      <AttachmentInput label="参考資料（任意）" />
    </FormFrame>
  );
}
