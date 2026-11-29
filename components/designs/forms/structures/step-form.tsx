"use client";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { useLocalForm, readForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { RadioGroup } from "../selections/radio-group";
import { buttonClass, secondaryClass } from "../fields/field";
import { email, text } from "../form-rules";
export function StepForm({
  branching = false,
  ...props
}: LocalFormProps & { branching?: boolean }) {
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState("personal");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const schema = z.object({
    name: text("お名前"),
    email,
    ...(branching && kind === "business"
      ? { company: text("会社名") }
      : { purpose: text("利用目的") }),
  });
  const form = useLocalForm(schema, props, true);
  useEffect(() => {
    heading.current?.focus();
  }, [step]);
  function next() {
    if (!form.ref.current) return;
    const current =
      step === 0
        ? z.object({ name: text("お名前"), email })
        : branching && kind === "business"
          ? z.object({ company: text("会社名") })
          : z.object({ purpose: text("利用目的") });
    const result = current.safeParse(readForm(form.ref.current));
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) nextErrors[String(issue.path[0])] = issue.message;
      setErrors(nextErrors);
      const el = form.ref.current.elements.namedItem(String(result.error.issues[0].path[0]));
      if (el instanceof HTMLElement) el.focus();
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
  }
  const names = ["基本情報", branching ? "利用区分" : "利用目的", "最終確認"];
  return (
    <FormFrame
      {...props}
      form={form}
      title={branching ? "利用申し込み" : "アカウント開設"}
      hideSubmit={step < 2}
      submitLabel="確認画面へ"
      variant="sections"
      onReviewEdit={() => setStep(0)}
    >
      <ol aria-label="進捗" className="flex gap-2">
        {names.map((name, i) => (
          <li
            key={name}
            aria-current={step === i ? "step" : undefined}
            className={`flex-1 border-t-2 pt-3 text-xs ${step >= i ? "border-blue-700 text-blue-800" : "border-neutral-200 text-neutral-500"}`}
          >
            {i + 1}. {name}
          </li>
        ))}
      </ol>
      <h3 ref={heading} tabIndex={-1} className="font-medium outline-none">
        ステップ{step + 1} / 3：{names[step]}
      </h3>
      <div hidden={step !== 0} className="space-y-5">
        <TextInput
          {...form.field("name")}
          error={errors.name || form.errors.name}
          label="お名前"
          required
        />
        <TextInput
          {...form.field("email")}
          error={errors.email || form.errors.email}
          label="メールアドレス"
          type="email"
          required
        />
      </div>
      <div hidden={step !== 1} className="space-y-5">
        {branching && (
          <RadioGroup
            label="ご利用区分"
            name="kind"
            value={kind}
            onChange={setKind}
            options={[
              { value: "personal", label: "個人" },
              { value: "business", label: "法人" },
            ]}
          />
        )}
        {branching && kind === "business" ? (
          <TextInput
            {...form.field("company")}
            error={errors.company || form.errors.company}
            label="会社名"
            required
          />
        ) : (
          <TextInput
            {...form.field("purpose")}
            error={errors.purpose || form.errors.purpose}
            label="利用目的"
            required
          />
        )}
      </div>
      {step === 2 && (
        <p className="text-sm leading-6 text-neutral-600">
          必要な項目が入力されています。次の画面で内容を確認できます。
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        {step > 0 && (
          <button
            type="button"
            disabled={form.pending}
            className={secondaryClass}
            onClick={() => setStep((s) => s - 1)}
          >
            前へ
          </button>
        )}
        {step < 2 && (
          <button type="button" className={buttonClass} onClick={next}>
            次へ
          </button>
        )}
      </div>
    </FormFrame>
  );
}
