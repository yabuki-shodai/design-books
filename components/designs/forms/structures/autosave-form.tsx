"use client";

import {
  useId,
  useState,
  useEffect,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
  useRef,
  useLayoutEffect,
} from "react";

/**
 * 自動保存フォーム
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FieldProps = {
  id?: string;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

type TextInputProps = FieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> & {
    size?: "sm" | "md" | "lg";
    variant?: "bordered" | "underline" | "filled";
    prefix?: ReactNode;
    suffix?: ReactNode;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
  };

function useField(
  props: FieldProps & {
    "aria-describedby"?: string;
  },
) {
  const generated = useId();
  const id = props.id ?? generated;
  return {
    id,
    "aria-invalid": !!props.error,
    "aria-describedby":
      [
        props["aria-describedby"],
        props.description && `${id}-description`,
        props.error && `${id}-error`,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
  };
}

function Field({
  id,
  label,
  description,
  error,
  required,
  className = "",
  children,
}: FieldProps & {
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 space-y-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium">
          {label}
          {required && <span className="ml-2 text-xs font-normal text-red-700">必須</span>}
        </label>
      )}
      {description && (
        <p id={`${id}-description`} className="text-xs leading-5 text-neutral-600">
          {description}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const controlClass =
  "block min-h-11 w-full min-w-0 rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-colors hover:border-neutral-400 focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-100 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 read-only:bg-neutral-50 aria-invalid:border-red-600 motion-reduce:transition-none";

function TextInput({
  label,
  description,
  error,
  required,
  className,
  prefix,
  suffix,
  leadingIcon,
  trailingIcon,
  variant = "bordered",
  size = "md",
  ...props
}: TextInputProps) {
  const field = useField({ ...props, description, error });
  return (
    <Field {...{ label, description, error, required, className }} id={field.id}>
      <div className="relative flex items-center gap-2">
        {(prefix || leadingIcon) && (
          <span className="pointer-events-none absolute left-3 flex items-center gap-1 text-sm text-neutral-500">
            {leadingIcon}
            {prefix}
          </span>
        )}
        <input
          {...props}
          {...field}
          required={required}
          className={`${controlClass} ${variant === "underline" ? "rounded-none border-0 border-b bg-transparent" : variant === "filled" ? "border-transparent bg-neutral-100" : ""} ${size === "sm" ? "py-2" : size === "lg" ? "min-h-13 py-3" : ""} ${prefix || leadingIcon ? "pl-10" : ""} ${suffix || trailingIcon ? "pr-12" : ""}`}
        />
        {(suffix || trailingIcon) && (
          <span className="absolute right-3 flex items-center text-sm text-neutral-500">
            {suffix}
            {trailingIcon}
          </span>
        )}
      </div>
    </Field>
  );
}

type TextareaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

function AutoResizeTextarea({
  label,
  description,
  error,
  className,
  required,
  onChange,
  ...props
}: TextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const field = useField({ ...props, description, error });
  const resize = () => {
    const node = ref.current;
    if (node) {
      node.style.height = "auto";
      node.style.height = `${node.scrollHeight}px`;
    }
  };
  useLayoutEffect(resize, [props.value, props.defaultValue]);
  return (
    <Field {...{ label, description, error, className, required }} id={field.id}>
      <textarea
        {...props}
        {...field}
        required={required}
        ref={ref}
        rows={2}
        className={`${controlClass} resize-none overflow-hidden`}
        onChange={(event) => {
          resize();
          onChange?.(event);
        }}
      />
    </Field>
  );
}

const secondaryClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:opacity-50";

function AutosaveForm({
  storageKey = "design-books:article-draft",
  onSave,
}: {
  storageKey?: string;
  onSave?: (draft: { title: string; body: string }) => void | Promise<void>;
} = {}) {
  const id = useId();
  const [draft, setDraft] = useState({ title: "", body: "" });
  const [status, setStatus] = useState("未保存");
  const [ready, setReady] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const value = JSON.parse(saved);
          if (typeof value.title === "string" && typeof value.body === "string") setDraft(value);
        }
        setStatus(saved ? "保存した下書きを復元しました" : "未保存");
        setReady(true);
      } catch {
        setStatus("下書きを読み込めませんでした。");
      }
    });
    return () => {
      active = false;
    };
  }, [storageKey]);
  useEffect(() => {
    if (!ready) return;
    let active = true;
    const save = setTimeout(async () => {
      setStatus("保存中…");
      try {
        if (onSave) await onSave(draft);
        else localStorage.setItem(storageKey, JSON.stringify(draft));
        if (active) setStatus("保存しました");
      } catch {
        if (active) setStatus("保存に失敗しました。再試行してください。");
      }
    }, 650);
    return () => {
      active = false;
      clearTimeout(save);
    };
  }, [draft, ready, storageKey, onSave, revision]);
  return (
    <form onSubmit={(e) => e.preventDefault()} className="mx-auto w-full max-w-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
        <h2 className="text-xl font-semibold">記事の下書き</h2>
        <p role="status" className="text-xs text-neutral-600">
          {status}
        </p>
      </div>
      <TextInput
        id={`${id}-title`}
        label="タイトル"
        value={draft.title}
        onChange={(e) => {
          setDraft({ ...draft, title: e.target.value });
          setStatus("変更あり");
        }}
      />
      <AutoResizeTextarea
        id={`${id}-body`}
        label="本文"
        value={draft.body}
        onChange={(e) => {
          setDraft({ ...draft, body: e.target.value });
          setStatus("変更あり");
        }}
      />
      {status.startsWith("保存に失敗") && (
        <button
          type="button"
          className={secondaryClass}
          onClick={() => {
            setRevision((v) => v + 1);
            setStatus("再試行中…");
          }}
        >
          再試行
        </button>
      )}
      <p className="text-xs text-neutral-600">
        下書きはこのブラウザに保存され、再読み込み後も復元できます。
      </p>
    </form>
  );
}

function AutosaveFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <AutosaveForm />
    </div>
  );
}

export { AutosaveForm };
export { AutosaveFormPreview as Example };
