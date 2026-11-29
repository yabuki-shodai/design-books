"use client";
import { StepForm } from "./step-form";
import type { LocalFormProps } from "../use-local-form";
export function MultiStepForm(props: LocalFormProps = {}) {
  return <StepForm {...props} />;
}
