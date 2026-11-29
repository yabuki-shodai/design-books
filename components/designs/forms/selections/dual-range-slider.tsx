"use client";
import { useControllable } from "../fields/field";
import { RangeSlider, type RangeSliderProps } from "./range-slider";
export function DualRangeSlider({
  value,
  defaultValue = [20, 80],
  onChange,
  label = "予算の範囲",
  min = 0,
  max = 100,
  ...props
}: Omit<RangeSliderProps, "value" | "defaultValue" | "onChange"> & {
  value?: [number, number];
  defaultValue?: [number, number];
  onChange?: (value: [number, number]) => void;
}) {
  const [range, setRange] = useControllable(value, defaultValue, onChange);
  const low = Math.max(min, Math.min(max, range[0]));
  const high = Math.max(low, Math.min(max, range[1]));
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 text-sm font-medium">{label}</legend>
      <RangeSlider
        {...props}
        id={undefined}
        name={props.name && `${props.name}Min`}
        label="最小値"
        min={min}
        max={max}
        value={low}
        onChange={(v) => setRange([Math.min(v, high), high])}
      />
      <RangeSlider
        {...props}
        id={undefined}
        name={props.name && `${props.name}Max`}
        label="最大値"
        min={min}
        max={max}
        value={high}
        onChange={(v) => setRange([low, Math.max(v, low)])}
      />
    </fieldset>
  );
}
