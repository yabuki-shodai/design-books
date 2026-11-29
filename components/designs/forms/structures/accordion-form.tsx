"use client";
import { useState } from "react";
import { z } from "zod";
import { ControlledAccordion } from "../../accordions/controlled-accordion";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { text, email } from "../form-rules";
const schema = z.object({ company: text("会社名"), email, message: text("ご相談内容", 2000) });
export function AccordionForm(props: LocalFormProps = {}) {
  const form = useLocalForm(schema, props, true);
  const [open, setOpen] = useState<string[]>(["company", "contact", "request"]);
  return (
    <FormFrame {...props} form={form} title="導入のご相談" submitLabel="相談内容を確認">
      <ControlledAccordion
        mode="multiple"
        openIds={[
          ...new Set([
            ...open,
            ...(form.errors.company ? ["company"] : []),
            ...(form.errors.email ? ["contact"] : []),
            ...(form.errors.message ? ["request"] : []),
          ]),
        ]}
        onOpenChange={setOpen}
        items={[
          {
            id: "company",
            title: "会社情報",
            content: <TextInput {...form.field("company")} label="会社名" required />,
          },
          {
            id: "contact",
            title: "ご連絡先",
            content: (
              <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
            ),
          },
          {
            id: "request",
            title: "ご相談内容",
            content: <Textarea {...form.field("message")} label="ご相談内容" required />,
          },
        ]}
      />
      <button
        type="button"
        className="min-h-11 text-sm underline focus-visible:outline-2"
        onClick={() => setOpen(["company", "contact", "request"])}
      >
        すべての項目を開く
      </button>
    </FormFrame>
  );
}
