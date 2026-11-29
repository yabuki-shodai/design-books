"use client";
import { PostalCodeInput } from "../fields/postal-code-input";
import { TextInput } from "../fields/text-input";
import { SelectInput } from "../selections/select-input";
import type { LocalFormState } from "../use-local-form";
const prefectures =
  "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県"
    .split(" ")
    .map((label) => ({ value: label, label }));
export function AddressFields({ form }: { form: LocalFormState }) {
  return (
    <fieldset className="min-w-0 space-y-5">
      <legend className="mb-4 font-medium">住所</legend>
      <div className="grid gap-5 sm:grid-cols-2">
        <PostalCodeInput {...form.field("postalCode")} label="郵便番号" required />
        <SelectInput
          {...form.field("prefecture")}
          label="都道府県"
          required
          options={prefectures}
        />
      </div>
      <TextInput
        {...form.field("city")}
        label="市区町村"
        autoComplete="address-level2"
        placeholder="千代田区"
        required
      />
      <TextInput
        {...form.field("street")}
        label="番地"
        autoComplete="address-line1"
        placeholder="丸の内1-1-1"
        required
      />
      <TextInput
        {...form.field("building")}
        label="建物名・部屋番号（任意）"
        autoComplete="address-line2"
        placeholder="サンプルビル 301"
      />
    </fieldset>
  );
}
