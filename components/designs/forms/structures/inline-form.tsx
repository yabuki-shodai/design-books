"use client";
import { z } from "zod";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { email } from "../form-rules";
const schema = z.object({ email });
export function InlineForm(props: LocalFormProps = {}) {
  const form = useLocalForm(schema, props, false);
  return (
    <FormFrame {...props} form={form} title="更新情報を受け取る" hideSubmit>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <TextInput
          {...form.field("email")}
          label="メールアドレス"
          type="email"
          autoComplete="email"
          required
          className="flex-1"
          placeholder="name@example.com"
        />
        <button
          type="submit"
          disabled={form.pending}
          className="min-h-11 rounded-md bg-neutral-900 px-5 py-2 text-sm text-white sm:mt-7"
        >
          {form.pending ? "登録中…" : "登録する"}
        </button>
      </div>
    </FormFrame>
  );
}
