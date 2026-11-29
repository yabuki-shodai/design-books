"use client";
import { Field, useField, useControllable, type FieldProps } from "../fields/field";
export type RangeSliderProps = FieldProps & {
  name?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  readOnly?: boolean;
  suffix?: string;
};
export function RangeSlider({
  value,
  defaultValue = 50,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  error,
  description,
  required,
  className,
  suffix = "",
  readOnly,
  ...props
}: RangeSliderProps) {
  const field = useField({ ...props, error, description });
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  const current = Math.max(min, Math.min(max, selected));
  return (
    <Field {...{ label, error, description, required, className }} id={field.id}>
      <div className="flex items-center gap-4">
        <input
          {...props}
          {...field}
          type="range"
          min={min}
          max={max}
          step={step}
          value={current}
          aria-readonly={readOnly}
          onChange={(e) => {
            if (!readOnly) setSelected(Number(e.target.value));
          }}
          className="h-11 min-w-0 flex-1 accent-blue-700 focus-visible:outline-2"
        />
        <output htmlFor={field.id} className="min-w-12 text-right text-sm tabular-nums">
          {current}
          {suffix}
        </output>
      </div>
      <div className="flex justify-between text-xs text-neutral-500">
        <span>
          {min}
          {suffix}
        </span>
        <span>
          {max}
          {suffix}
        </span>
      </div>
    </Field>
  );
}
