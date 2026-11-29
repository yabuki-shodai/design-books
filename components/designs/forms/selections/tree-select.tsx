"use client";
import { useId, useRef, useEffect } from "react";
import { useControllable } from "../fields/field";
import type { Option, SelectionProps } from "./selection-types";
function leaves(option: Option): string[] {
  return option.children?.length ? option.children.flatMap(leaves) : [option.value];
}
function Branch({
  option,
  selected,
  toggle,
  disabled,
  name,
}: {
  option: Option;
  selected: string[];
  toggle: (keys: string[]) => void;
  disabled?: boolean;
  name?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const keys = leaves(option);
  const all = keys.every((k) => selected.includes(k));
  const some = keys.some((k) => selected.includes(k));
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = some && !all;
  }, [all, some]);
  const check = (
    <label className="flex min-h-11 items-center gap-3 text-sm">
      <input
        ref={ref}
        type="checkbox"
        name={option.children ? undefined : name}
        value={option.value}
        checked={all}
        disabled={disabled || option.disabled}
        onChange={() => toggle(keys)}
        className="size-4 accent-blue-700"
      />
      {option.label}
    </label>
  );
  return (
    <li>
      {option.children?.length ? (
        <details open>
          <summary className="cursor-pointer text-sm">{option.label}</summary>
          <div className="pl-4">
            {check}
            <ul className="border-l border-neutral-200 pl-4">
              {option.children.map((child) => (
                <Branch
                  key={child.value}
                  {...{ selected, toggle, disabled, name }}
                  option={child}
                  disabled={disabled || option.disabled}
                />
              ))}
            </ul>
          </div>
        </details>
      ) : (
        check
      )}
    </li>
  );
}
export function TreeSelect({
  options,
  value,
  defaultValue = [],
  onChange,
  label,
  disabled,
  readOnly,
  name,
  error,
  required,
  description,
}: SelectionProps<string[]>) {
  const id = useId();
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  const locked = options
    .flatMap(function collect(o): Option[] {
      return o.disabled ? [o] : (o.children?.flatMap(collect) ?? []);
    })
    .flatMap(leaves);
  function toggle(keys: string[]) {
    const allowed = keys.filter((k) => !locked.includes(k));
    if (allowed.every((k) => selected.includes(k)))
      setSelected(selected.filter((k) => !allowed.includes(k)));
    else setSelected([...new Set([...selected, ...allowed])]);
  }
  return (
    <fieldset disabled={disabled || readOnly} className="space-y-3" aria-describedby={`${id}-help`}>
      <legend className="text-sm font-medium">
        {label}
        {required && "（必須）"}
      </legend>
      {description && <p className="text-xs text-neutral-600">{description}</p>}
      <ul>
        {options.map((option) => (
          <Branch
            key={option.value}
            {...{ option, selected, toggle, name }}
            disabled={disabled || readOnly}
          />
        ))}
      </ul>
      <p id={`${id}-help`} className="text-sm text-red-700">
        {error}
      </p>
    </fieldset>
  );
}
