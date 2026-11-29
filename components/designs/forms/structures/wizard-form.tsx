"use client";
import { StepForm } from "./step-form";
import type { LocalFormProps } from "../use-local-form";
export function WizardForm(props: LocalFormProps = {}) {
  return <StepForm {...props} branching />;
}
