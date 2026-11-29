"use client";
import { useRef, useState } from "react";
import { z } from "zod";
import { Plus, Trash2 } from "lucide-react";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { TextInput } from "../fields/text-input";
import { secondaryClass } from "../fields/field";
import { email } from "../form-rules";
export function DynamicFieldForm(props: LocalFormProps = {}) {
  const [ids, setIds] = useState([0]);
  const next = useRef(1);
  const schema = z.object(Object.fromEntries(ids.map((id) => [`member-${id}`, email])));
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="メンバーをまとめて招待" submitLabel="招待内容を確認">
      <div className="space-y-4">
        {ids.map((id, index) => (
          <div key={id} className="flex items-start gap-2">
            <TextInput
              {...form.field(`member-${id}`)}
              label={`メンバー${index + 1}のメールアドレス`}
              type="email"
              required
              className="flex-1"
            />
            <button
              type="button"
              aria-label={`メンバー${index + 1}を削除`}
              disabled={ids.length === 1}
              className="mt-7 rounded p-3 hover:bg-neutral-100 focus-visible:outline-2 disabled:opacity-40"
              onClick={() => setIds((current) => current.filter((v) => v !== id))}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        disabled={ids.length >= 10}
        className={secondaryClass}
        onClick={() => {
          const id = next.current++;
          setIds((current) => [...current, id]);
          requestAnimationFrame(() => document.getElementById(`${form.id}-member-${id}`)?.focus());
        }}
      >
        <Plus size={16} />
        入力欄を追加（最大10件）
      </button>
    </FormFrame>
  );
}
