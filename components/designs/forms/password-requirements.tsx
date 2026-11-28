"use client";

import { Circle, CircleCheck } from "lucide-react";
import { passwordRequirements, passwordSchema } from "@/utils/validation-schemers/password-schema";

type PasswordRequirementsProps = {
  id: string;
  value: string;
};

export function PasswordRequirements({ id, value }: PasswordRequirementsProps) {
  const result = passwordSchema.safeParse(value);
  const errors = result.success ? [] : result.error.issues.map(({ message }) => message);

  return (
    <ul id={id} aria-label="パスワードの条件" className="mt-2 flex flex-col gap-1 text-sm">
      {Object.entries(passwordRequirements).map(([key, { label, message }]) => {
        const satisfied = value.length > 0 && !errors.includes(message);
        const Icon = satisfied ? CircleCheck : Circle;

        return (
          <li
            key={key}
            className={`flex items-start gap-2 ${satisfied ? "text-emerald-700" : "text-gray-500"}`}
          >
            <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <span className="sr-only">
                {satisfied ? "満たしています：" : "満たしていません："}
              </span>
              {label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
