"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { SelectInput } from "../selections/select-input";
import { PhoneInput } from "../fields/phone-input";
import { AddressFields } from "./address-fields";
import { text, phone, addressShape, optionalText, selection } from "../form-rules";
export function ShippingForm(props: LocalFormProps = {}) {
  const schema = z.object({
    name: text("受取人名"),
    phone,
    ...addressShape,
    deliveryTime: selection(["any", "morning", "evening"]),
    notes: optionalText,
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="配送先の登録" variant="sections">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput {...form.field("name")} label="受取人名" autoComplete="shipping name" required />
        <PhoneInput {...form.field("phone")} label="電話番号" required />
      </div>
      <AddressFields form={form} />
      <SelectInput
        {...form.field("deliveryTime")}
        label="お届け時間帯"
        options={[
          { value: "any", label: "指定なし" },
          { value: "morning", label: "午前中" },
          { value: "evening", label: "18時〜20時" },
        ]}
        required
      />
      <Textarea {...form.field("notes")} label="配送時のご要望（任意）" rows={2} />
    </FormFrame>
  );
}
