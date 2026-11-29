"use client";
import { Star } from "lucide-react";
import { RadioGroup } from "./radio-group";
import { useControllable } from "../fields/field";
import type { FieldProps } from "../fields/field";
export function RatingInput({
  value,
  defaultValue = 0,
  onChange,
  max = 5,
  ...props
}: FieldProps & {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  max?: number;
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
}) {
  const [rating, setRating] = useControllable(value, defaultValue, onChange);
  return (
    <div className="space-y-2">
      <div aria-hidden="true" className="flex gap-1 text-amber-600">
        {Array.from({ length: max }, (_, i) => (
          <Star key={i} size={22} fill={i < rating ? "currentColor" : "none"} />
        ))}
      </div>
      <RadioGroup
        {...props}
        value={String(rating)}
        onChange={(v) => setRating(Number(v))}
        variant="segmented"
        options={Array.from({ length: max }, (_, i) => ({
          value: String(i + 1),
          label: `${i + 1}点`,
        }))}
      />
    </div>
  );
}
