import type { FieldProps } from "../fields/field";
export type Option = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  children?: Option[];
};
export type SelectionProps<T = string> = FieldProps & {
  name?: string;
  options: readonly Option[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  clearable?: boolean;
  emptyMessage?: string;
  maxSelections?: number;
};
