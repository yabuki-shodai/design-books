"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, X, Check } from "lucide-react";
import { Field, controlClass, useField, useControllable } from "../fields/field";
import type { SelectionProps } from "./selection-types";
export function Combobox({
  options,
  value,
  defaultValue = "",
  onChange,
  label,
  description,
  error,
  required,
  className,
  name,
  disabled,
  readOnly,
  placeholder = "入力または選択",
  emptyMessage = "該当する候補がありません。",
  clearable,
  allowCustom = true,
  searchable = true,
  onBlur,
  onFocus,
  ...props
}: SelectionProps & { allowCustom?: boolean; searchable?: boolean }) {
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  const field = useField({ ...props, description, error });
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const filtered = options.filter(
    (o) => !searchable || o.label.toLocaleLowerCase("ja").includes(query.toLocaleLowerCase("ja")),
  );
  useEffect(() => {
    if (!open) return;
    function close(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  useEffect(() => {
    if (open && active >= 0)
      document.getElementById(`${field.id}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, field.id]);
  function choose(v: string) {
    setSelected(v);
    setQuery("");
    setOpen(false);
    setActive(-1);
    input.current?.focus();
  }
  function move(direction: number) {
    setOpen(true);
    const enabled = filtered.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);
    const position = enabled.indexOf(active);
    setActive(enabled[(position + direction + enabled.length) % enabled.length] ?? -1);
  }
  return (
    <Field {...{ label, description, error, required, className }} id={field.id}>
      <div ref={root} className="relative">
        <div className="relative">
          <input
            {...field}
            data-field-name={name}
            ref={input}
            role="combobox"
            aria-autocomplete={searchable ? "list" : "none"}
            aria-expanded={open}
            aria-controls={open ? `${field.id}-list` : undefined}
            aria-activedescendant={open && active >= 0 ? `${field.id}-option-${active}` : undefined}
            autoComplete="off"
            disabled={disabled}
            readOnly={readOnly || !searchable}
            required={required}
            placeholder={placeholder}
            value={open ? query : (options.find((o) => o.value === selected)?.label ?? selected)}
            className={`${controlClass} pr-20`}
            onFocus={onFocus}
            onClick={() => {
              if (!readOnly) {
                setQuery("");
                setOpen(true);
              }
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(-1);
              setOpen(true);
              if (allowCustom) setSelected(e.target.value);
            }}
            onBlur={() => {
              onBlur?.();
            }}
            onKeyDown={(e) => {
              if (readOnly || e.nativeEvent.isComposing) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                move(e.key === "ArrowDown" ? 1 : -1);
              }
              if (e.key === "Home" && open) {
                e.preventDefault();
                setActive(filtered.findIndex((o) => !o.disabled));
              }
              if (e.key === "End" && open) {
                e.preventDefault();
                setActive(filtered.findLastIndex((o) => !o.disabled));
              }
              if (e.key === "Escape" || e.key === "Tab") {
                setOpen(false);
                setQuery("");
              }
              if (e.key === "Enter" && open) {
                e.preventDefault();
                if (filtered[active] && !filtered[active].disabled) choose(filtered[active].value);
                else if (allowCustom && query.trim()) choose(query.trim());
              }
            }}
          />
          <div className="absolute right-1 top-0 flex h-full items-center">
            {clearable && selected && (
              <button
                type="button"
                disabled={disabled || readOnly}
                aria-label="選択をクリア"
                className="p-2 focus-visible:outline-2"
                onClick={() => choose("")}
              >
                <X size={16} />
              </button>
            )}
            <button
              type="button"
              disabled={disabled || readOnly}
              aria-label="候補を表示"
              aria-expanded={open}
              className="p-2 focus-visible:outline-2"
              onClick={() => {
                input.current?.focus();
                setQuery("");
                setOpen(!open);
              }}
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
        <input type="hidden" name={name} value={selected} disabled={disabled} />
        {open && (
          <ul
            id={`${field.id}-list`}
            role="listbox"
            aria-label={label}
            className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-md border border-neutral-300 bg-white py-1 shadow-sm"
          >
            {filtered.length ? (
              filtered.map((option, index) => (
                <li
                  id={`${field.id}-option-${index}`}
                  key={option.value}
                  role="option"
                  aria-selected={selected === option.value}
                  aria-disabled={option.disabled}
                  className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-3 text-sm ${active === index ? "bg-blue-50" : ""} ${option.disabled ? "opacity-40" : "hover:bg-neutral-100"}`}
                  onPointerDown={(e) => e.preventDefault()}
                  onMouseMove={() => setActive(index)}
                  onClick={() => {
                    if (!option.disabled) choose(option.value);
                  }}
                >
                  {option.label}
                  {selected === option.value && <Check size={16} aria-hidden="true" />}
                </li>
              ))
            ) : (
              <li className="px-3 py-4 text-sm text-neutral-600">{emptyMessage}</li>
            )}
          </ul>
        )}
      </div>
    </Field>
  );
}
