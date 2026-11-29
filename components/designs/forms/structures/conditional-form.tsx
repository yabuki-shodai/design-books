"use client";
import { z } from "zod";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { SelectInput } from "../selections/select-input";
import { text, email } from "../form-rules";
import { useState } from "react";
const schema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("personal"), name: text("お名前"), email }),
  z.object({ kind: z.literal("business"), name: text("お名前"), email, company: text("会社名") }),
]);
export function ConditionalForm(props: LocalFormProps = {}) {
  const [kind, setKind] = useState("personal");
  const form = useLocalForm(schema, props, false);
  return (
    <FormFrame {...props} form={form} title="利用者情報">
      <SelectInput
        {...form.field("kind")}
        label="利用区分"
        value={kind}
        onChange={setKind}
        options={[
          { value: "personal", label: "個人" },
          { value: "business", label: "法人" },
        ]}
        required
      />
      <TextInput {...form.field("name")} label="お名前" required />
      <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
      {kind === "business" && (
        <TextInput {...form.field("company")} label="会社名" autoComplete="organization" required />
      )}
    </FormFrame>
  );
}
