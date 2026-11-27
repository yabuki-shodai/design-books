"use client";

import { blogPostSchema, blogPostDraftSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

export const BlogPostForm = () => {
  const validation = useFormValidation(blogPostSchema, blogPostDraftSchema);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-3xl flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4">
        <h2 className="text-xl font-semibold text-gray-900">記事を投稿</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={validation.onDraftSave}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            下書き保存
          </button>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            公開する
          </button>
        </div>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        タイトル
        <input
          {...validation.field("title")}
          required
          type="text"
          placeholder="記事のタイトルを入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("title")}
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          カテゴリ
          <select
            {...validation.field("category")}
            required
            defaultValue="お知らせ"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>お知らせ</option>
            <option>開発メモ</option>
            <option>イベント</option>
            <option>運営より</option>
          </select>
          {validation.error("category")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          公開設定
          <select
            {...validation.field("status")}
            required
            defaultValue="公開"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>公開</option>
            <option>下書き</option>
            <option>限定公開</option>
          </select>
          {validation.error("status")}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        概要
        <textarea
          {...validation.field("summary")}
          rows={3}
          placeholder="一覧に表示する短い説明を入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("summary")}
      </label>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        本文
        <textarea
          {...validation.field("body")}
          required
          rows={10}
          placeholder="本文を入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm leading-7 text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("body")}
      </label>
      {validation.feedback}
    </form>
  );
};
