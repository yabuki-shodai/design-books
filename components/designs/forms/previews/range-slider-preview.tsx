"use client";
import { RangeSlider } from "../selections/range-slider";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function RangeSliderPreview() {
  const form = useLocalForm(z.object({ value: z.coerce.number().min(0).max(100) }));
  return (
    <FormFrame form={form} title="数値スライダー" submitLabel="入力内容を確認">
      <RangeSlider
        {...form.field("value")}
        label="音量"
        defaultValue={40}
        min={0}
        max={100}
        step={5}
        suffix="%"
      />
    </FormFrame>
  );
}
export function RangeSliderThumbnail() {
  return (
    <FormThumbnail
      sample="range-slider"
      title="数値スライダー"
      fields={["音量"]}
      kind="selection"
      layout="stack"
    />
  );
}
