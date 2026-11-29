"use client";
import { useState } from "react";
import { z } from "zod";
import { useLocalForm, readForm, type LocalFormProps } from "../use-local-form";
import { TextInput } from "../fields/text-input";
import { buttonClass, secondaryClass } from "../fields/field";
import { email, text } from "../form-rules";
const schema = z.object({ name: text("表示名"), email });
export function EditableForm(props: LocalFormProps = {}) {
  const [saved, setSaved] = useState({
    name: props.initialValues?.name ?? "山田 花子",
    email: props.initialValues?.email ?? "hanako@example.com",
  });
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const form = useLocalForm(schema, {
    ...props,
    initialValues: saved,
    onSubmit: async (values) => {
      await props.onSubmit?.(values);
      setSaved(values as typeof saved);
      setEditing(false);
      setMessage("変更を保存しました（プレビュー内のみ）。");
    },
  });
  return (
    <section className="mx-auto w-full max-w-xl space-y-5">
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 pb-4">
        <h2 className="text-xl font-semibold">連絡先</h2>
        {!editing && (
          <button
            type="button"
            className={secondaryClass}
            onClick={() => {
              form.restart();
              setEditing(true);
              setMessage("");
            }}
          >
            編集する
          </button>
        )}
      </div>
      {editing ? (
        <form {...form.formProps} className="space-y-5">
          <TextInput {...form.field("name")} label="表示名" required />
          <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={form.pending} className={buttonClass}>
              {form.pending ? "保存中…" : "保存する"}
            </button>
            <button
              type="button"
              disabled={form.pending}
              className={secondaryClass}
              onClick={() => {
                const current = form.ref.current && readForm(form.ref.current);
                const dirty =
                  current && (current.name !== saved.name || current.email !== saved.email);
                setEditing(false);
                setMessage(dirty ? "変更を取り消しました。" : "編集を終了しました。");
                props.onCancel?.();
              }}
            >
              キャンセル
            </button>
          </div>
          <p role="alert" className="text-sm text-red-700">
            {form.failure}
          </p>
        </form>
      ) : (
        <dl className="space-y-4 text-sm">
          <div>
            <dt className="text-neutral-500">表示名</dt>
            <dd className="mt-1">{saved.name}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">メールアドレス</dt>
            <dd className="mt-1 break-all">{saved.email}</dd>
          </div>
        </dl>
      )}
      <p role="status" className="text-sm text-neutral-600">
        {message}
      </p>
    </section>
  );
}
