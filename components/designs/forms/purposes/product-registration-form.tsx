"use client";
import { useLocalForm, type LocalFormProps } from "../use-local-form";
import { FormFrame } from "../form-frame";
import { z } from "zod";
import { TextInput } from "../fields/text-input";
import { Textarea } from "../fields/textarea";
import { SelectInput } from "../selections/select-input";
import { CurrencyInput } from "../fields/currency-input";
import { NumberInput } from "../fields/number-input";
import { ImageUpload } from "../uploads/image-upload";
import { text, amount, selection } from "../form-rules";
export function ProductRegistrationForm(props: LocalFormProps = {}) {
  const schema = z.object({
    productName: text("商品名", 100),
    sku: text("商品コード", 40),
    price: amount,
    stock: z.coerce
      .number()
      .int("在庫数は整数で入力してください。")
      .min(0, "在庫数は0以上で入力してください。"),
    category: selection(["stationery", "interior", "other"]),
    description: text("商品説明", 2000),
  });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame {...props} form={form} title="商品の登録" variant="sections">
      <fieldset className="space-y-5">
        <legend className="mb-4 font-semibold">基本情報</legend>
        <TextInput {...form.field("productName")} label="商品名" required />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput {...form.field("sku")} label="商品コード" placeholder="NOTE-001" required />
          <SelectInput
            {...form.field("category")}
            label="カテゴリ"
            options={[
              { value: "stationery", label: "文房具" },
              { value: "interior", label: "インテリア" },
              { value: "other", label: "その他" },
            ]}
            required
          />
        </div>
        <Textarea {...form.field("description")} label="商品説明" required />
      </fieldset>
      <fieldset className="space-y-5 border-t border-neutral-200 pt-5">
        <legend className="mb-4 font-semibold">価格・在庫・画像</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <CurrencyInput
            name="price"
            label="販売価格（税込）"
            error={form.errors.price}
            required
            min={1}
          />
          <NumberInput {...form.field("stock")} label="在庫数" min={0} step={1} required />
        </div>
        <ImageUpload label="商品画像（任意）" />
      </fieldset>
    </FormFrame>
  );
}
