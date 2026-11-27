"use client";

import { useId, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { ControlledAccordion } from "./controlled-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

export function FormAccordion({
  items,
  defaultOpenIds = ["profile"],
  mode = "multiple",
  ...props
}: AccordionProps = {}) {
  const id = useId();
  const [openIds, setOpenIds] = useState<string[]>([...defaultOpenIds]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);
  const inputClass =
    "mt-2 block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 outline-none focus:border-blue-600 aria-invalid:border-red-600";
  const field = (name: string) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: string) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className="mt-2 text-sm text-red-700">
        {errors[name]}
      </p>
    ) : null;
  const defaultItems: AccordionItem[] = [
    {
      id: "profile",
      title: "基本情報",
      content: (
        <div>
          <label htmlFor={`${id}-name`}>
            お名前
            <input {...field("name")} autoComplete="name" required className={inputClass} />
          </label>
          {error("name")}
        </div>
      ),
    },
    {
      id: "contact",
      title: "連絡先",
      content: (
        <div>
          <label htmlFor={`${id}-email`}>
            メールアドレス
            <input
              {...field("email")}
              type="email"
              autoComplete="email"
              required
              className={inputClass}
            />
          </label>
          {error("email")}
        </div>
      ),
    },
    {
      id: "message",
      title: "お問い合わせ内容",
      content: (
        <div>
          <label htmlFor={`${id}-message`}>
            お問い合わせ内容
            <textarea {...field("message")} rows={4} required className={inputClass} />
          </label>
          {error("message")}
        </div>
      ),
    },
  ];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    const next: Record<string, string> = {};
    if (!values.name) next.name = "お名前を入力してください。";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "メールアドレスを正しく入力してください。";
    if (!values.message) next.message = "お問い合わせ内容を入力してください。";
    const section: Record<string, string> = {
      name: "profile",
      email: "contact",
      message: "message",
    };
    const invalid = Object.keys(next);
    flushSync(() => {
      setErrors(next);
      setConfirmed(!invalid.length);
      if (invalid.length)
        setOpenIds(
          mode === "single"
            ? [section[invalid[0]]]
            : [...new Set([...openIds, ...invalid.map((name) => section[name])])],
        );
    });
    if (invalid[0]) (form.elements.namedItem(invalid[0]) as HTMLElement | null)?.focus();
  }
  return (
    <form
      noValidate
      onSubmit={submit}
      onChange={() => setConfirmed(false)}
      className="w-full space-y-4"
    >
      <ControlledAccordion
        items={items ?? defaultItems}
        mode={mode}
        openIds={openIds}
        onOpenChange={setOpenIds}
        variant="card"
        {...props}
      />
      <button
        type="submit"
        className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        入力内容を確認する
      </button>
      <p
        role="status"
        className={`text-sm ${Object.keys(errors).length ? "text-red-700" : "text-emerald-700"}`}
      >
        {confirmed
          ? "入力内容を確認しました。"
          : Object.keys(errors).length
            ? "入力内容を確認してください。"
            : ""}
      </p>
    </form>
  );
}
