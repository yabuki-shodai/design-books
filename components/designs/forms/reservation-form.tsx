"use client";

import { reservationSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

export const ReservationForm = () => {
  const validation = useFormValidation(reservationSchema);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-2xl flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-semibold text-gray-900">来店予約</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          日付
          <input
            {...validation.field("date")}
            required
            type="date"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("date")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          時間
          <select
            {...validation.field("time")}
            required
            defaultValue="10:00"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>10:00</option>
            <option>11:00</option>
            <option>13:00</option>
            <option>14:00</option>
            <option>15:00</option>
            <option>16:00</option>
          </select>
          {validation.error("time")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          人数
          <select
            {...validation.field("guests")}
            required
            defaultValue="2名"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>1名</option>
            <option>2名</option>
            <option>3名</option>
            <option>4名</option>
            <option>5名以上</option>
          </select>
          {validation.error("guests")}
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          お名前
          <input
            {...validation.field("name")}
            required
            type="text"
            placeholder="山田 太郎"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("name")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          電話番号
          <input
            {...validation.field("phone")}
            required
            type="tel"
            placeholder="090-1234-5678"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("phone")}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        メールアドレス
        <input
          {...validation.field("email")}
          required
          type="email"
          placeholder="example@example.com"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("email")}
      </label>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        ご要望
        <textarea
          {...validation.field("request")}
          rows={4}
          placeholder="ご希望があればご入力ください"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("request")}
      </label>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-green-600 px-5 text-sm font-medium text-white transition hover:bg-green-700"
        >
          予約を確定する
        </button>
      </div>
      {validation.feedback}
    </form>
  );
};
