"use client";
import { Search } from "lucide-react";
import { TextInput, type TextInputProps } from "./text-input";
export function IconInput({
  leadingIcon = <Search size={18} aria-hidden="true" />,
  ...props
}: TextInputProps) {
  return <TextInput {...props} leadingIcon={leadingIcon} />;
}
