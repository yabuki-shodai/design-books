"use client";
import { DualRangeSlider } from "../selections/dual-range-slider";
import { FormThumbnail } from "./form-thumbnail";
import { z } from "zod";
import { useLocalForm } from "../use-local-form";
import { FormFrame } from "../form-frame";
export function DualRangeSliderPreview() {
  const form = useLocalForm(
    z
      .object({ budgetMin: z.coerce.number(), budgetMax: z.coerce.number() })
      .refine((v) => v.budgetMin <= v.budgetMax, {
        path: ["budgetMax"],
        message: "最小値は最大値以下にしてください。",
      }),
  );
  return (
    <FormFrame form={form} title="最小値・最大値の範囲選択" submitLabel="入力内容を確認">
      <DualRangeSlider name="budget" label="予算の範囲" min={0} max={100} step={5} suffix="万円" />
    </FormFrame>
  );
}
export function DualRangeSliderThumbnail() {
  return (
    <FormThumbnail
      sample="dual-range-slider"
      title="最小値・最大値の範囲選択"
      fields={["最小予算", "最大予算"]}
      kind="selection"
      layout="stack"
    />
  );
}
