"use client";
import { useControllable } from "./field";
import { DateInput } from "./date-input";
export type DateRange = { start: string; end: string };
export function DateRangeInput({
  value,
  defaultValue = { start: "", end: "" },
  onChange,
  disabled,
  readOnly,
  required,
  name = "period",
  error,
}: {
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (value: DateRange) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
  error?: string;
}) {
  const [range, setRange] = useControllable(value, defaultValue, onChange);
  return (
    <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2">
      <legend className="mb-3 text-sm font-medium">対象期間{required && "（必須）"}</legend>
      <DateInput
        name={`${name}Start`}
        label="開始日"
        {...{ disabled, readOnly, required }}
        value={range.start}
        onChange={(e) => setRange({ ...range, start: e.target.value })}
      />
      <DateInput
        name={`${name}End`}
        label="終了日"
        {...{ disabled, readOnly, required }}
        min={range.start || undefined}
        value={range.end}
        error={
          error ||
          (range.start && range.end && range.start > range.end
            ? "終了日は開始日以降にしてください。"
            : undefined)
        }
        onChange={(e) => setRange({ ...range, end: e.target.value })}
      />
    </fieldset>
  );
}
