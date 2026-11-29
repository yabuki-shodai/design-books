"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { useState } from "react";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { RadioGroup } from "../selections/radio-group";
import { AddressFields } from "./address-fields";
import { PaymentFields, paymentShape } from "./payment-fields";
import { text, email, addressShape, optionalText, selection } from "../form-rules";
export function CheckoutForm(props: LocalFormProps = {}) {
  const [billing, setBilling] = useState("same");
  const schema = z
    .object({
      name: text("受取人名"),
      email,
      ...addressShape,
      ...paymentShape,
      billing: selection(["same", "different"]),
      billingAddress: optionalText,
    })
    .superRefine((v, ctx) => {
      if (v.billing === "different" && !v.billingAddress?.trim())
        ctx.addIssue({
          code: "custom",
          path: ["billingAddress"],
          message: "請求先住所を入力してください。",
        });
    });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="購入手続き"
      variant="sections"
      submitLabel="注文内容を確認"
    >
      <section className="border-y border-neutral-200 py-4">
        <h3 className="font-medium">ご注文内容</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt>デスクノート × 1</dt>
            <dd>2,400円</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>送料</dt>
            <dd>500円</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-neutral-200 pt-2 font-semibold">
            <dt>合計（税込）</dt>
            <dd>2,900円</dd>
          </div>
        </dl>
      </section>
      <TextInput {...form.field("name")} label="受取人名" required />
      <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
      <AddressFields form={form} />
      <PaymentFields form={form} />
      <RadioGroup
        {...form.field("billing")}
        label="請求先"
        value={billing}
        onChange={setBilling}
        options={[
          { value: "same", label: "配送先と同じ" },
          { value: "different", label: "別の住所" },
        ]}
      />
      {billing === "different" && (
        <Textarea {...form.field("billingAddress")} label="請求先住所" required />
      )}
    </FormFrame>
  );
}
