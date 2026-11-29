"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { TextInput, type TextInputProps } from "./text-input";
export function PasswordField(props: TextInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextInput
      autoComplete="new-password"
      {...props}
      type={visible ? "text" : "password"}
      trailingIcon={
        <button
          type="button"
          disabled={props.disabled}
          aria-label={visible ? "パスワードを隠す" : "パスワードを表示"}
          aria-pressed={visible}
          className="rounded p-2 focus-visible:outline-2"
          onClick={() => setVisible(!visible)}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      }
    />
  );
}
