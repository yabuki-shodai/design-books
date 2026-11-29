"use client";

import {
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type ClipboardEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";

const SEPARATORS = /[,，\s]+/;
export function mergeTagValues(values: string[], inputValue: string): string[] {
  return [
    ...new Set(
      [...values, ...inputValue.split(SEPARATORS)].map((value) => value.trim()).filter(Boolean),
    ),
  ];
}
export type TagInputProps = Pick<
  ComponentPropsWithoutRef<"input">,
  | "id"
  | "name"
  | "placeholder"
  | "disabled"
  | "aria-label"
  | "aria-describedby"
  | "onBlur"
  | "onFocus"
  | "readOnly"
  | "required"
> & {
  label: ReactNode;
  values: string[];
  inputValue: string;
  onValuesChange: (values: string[]) => void;
  onInputValueChange: (value: string) => void;
  className?: string;
  description?: string;
  error?: string;
  maxSelections?: number;
};
export function TagInput({
  label,
  values,
  inputValue,
  onValuesChange,
  onInputValueChange,
  className = "",
  disabled,
  readOnly,
  required,
  description,
  error,
  maxSelections = Infinity,
  ...inputProps
}: TagInputProps) {
  const generatedId = useId();
  const id = inputProps.id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const isComposing = useRef(false);
  const [message, setMessage] = useState("");
  const locked = disabled || readOnly;
  const addTags = (value: string) => {
    if (locked) return;
    const next = mergeTagValues(values, value);
    if (next.length > maxSelections) {
      setMessage(`タグは${maxSelections}件まで追加できます。`);
      return;
    }
    onValuesChange(next);
    onInputValueChange("");
    setMessage("");
  };
  const removeTag = (value: string) => {
    if (locked) return;
    onValuesChange(values.filter((tag) => tag !== value));
    setMessage("");
    inputRef.current?.focus();
  };
  const clearAll = () => {
    if (locked) return;
    onValuesChange([]);
    onInputValueChange("");
    setMessage("");
    inputRef.current?.focus();
  };
  const handleInput = (value: string) => {
    if (locked) return;
    if (!isComposing.current && SEPARATORS.test(value)) {
      addTags(value);
      return;
    }
    onInputValueChange(value);
    setMessage("");
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (locked || isComposing.current || event.nativeEvent.isComposing) return;
    switch (event.key) {
      case "Enter":
        event.preventDefault();
        addTags(inputValue);
        break;
      case "Tab":
        if (inputValue.trim()) addTags(inputValue);
        break;
      case "Backspace":
        if (!inputValue && values.length > 0) {
          event.preventDefault();
          onValuesChange(values.slice(0, -1));
          setMessage("");
        }
        break;
    }
  };
  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    if (locked || isComposing.current) return;
    event.preventDefault();
    const input = event.currentTarget;
    const start = input.selectionStart ?? inputValue.length;
    const end = input.selectionEnd ?? start;
    addTags(
      inputValue.slice(0, start) + event.clipboardData.getData("text") + inputValue.slice(end),
    );
  };
  const currentError = message || error;
  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div id={`${id}-label`} className="py-2 text-sm font-medium">
          {typeof label === "string" ? <label htmlFor={id}>{label}</label> : label}
          {required && <span className="ml-2 text-xs font-normal text-red-700">必須</span>}
        </div>
        <div className="flex shrink-0 items-center gap-3 whitespace-nowrap text-xs text-neutral-600">
          <span aria-live="polite" aria-atomic="true">
            {values.length}件
          </span>
          <button
            type="button"
            aria-controls={id}
            disabled={locked || (values.length === 0 && inputValue.length === 0)}
            className="min-h-11 rounded underline underline-offset-2 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            onClick={clearAll}
          >
            すべて削除
          </button>
        </div>
      </div>
      {description && (
        <p id={`${id}-description`} className="text-xs leading-5 text-neutral-600">
          {description}
        </p>
      )}
      <div
        className={`flex max-h-40 min-h-11 w-full min-w-0 flex-wrap items-center gap-1 overflow-y-auto rounded-md border bg-white px-3 py-1 text-sm transition-colors focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-100 motion-reduce:transition-none ${currentError ? "border-red-600" : "border-neutral-300 hover:border-neutral-400"} ${locked ? "cursor-not-allowed bg-neutral-50 text-neutral-500" : "cursor-text"} ${className}`}
        onClick={(event) => {
          if (!locked && !(event.target as HTMLElement).closest("button"))
            inputRef.current?.focus();
        }}
      >
        {values.map((value) => (
          <span
            key={value}
            className="flex max-w-full items-center gap-1 rounded bg-neutral-100 pl-2 text-xs"
          >
            <span className="min-w-0 break-all">{value}</span>
            <button
              type="button"
              aria-label={`${value}を削除`}
              disabled={locked}
              className="shrink-0 rounded p-2.5 text-neutral-500 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed"
              onClick={() => removeTag(value)}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          {...inputProps}
          id={id}
          ref={inputRef}
          type="text"
          disabled={disabled}
          readOnly={readOnly}
          aria-required={required}
          aria-labelledby={inputProps["aria-label"] ? undefined : `${id}-label`}
          aria-invalid={!!currentError}
          aria-describedby={
            [
              inputProps["aria-describedby"],
              description && `${id}-description`,
              currentError && `${id}-error`,
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
          value={inputValue}
          className="h-9 min-w-16 flex-1 basis-16 border-0 bg-transparent p-0 text-base outline-none md:text-sm"
          onChange={(event) => handleInput(event.currentTarget.value)}
          onCompositionStart={() => {
            isComposing.current = true;
          }}
          onCompositionEnd={(event) => {
            isComposing.current = false;
            handleInput(event.currentTarget.value);
          }}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
        />
      </div>
      {currentError && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {currentError}
        </p>
      )}
    </div>
  );
}
