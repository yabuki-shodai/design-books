export const ErrorInput = () => {
  return (
    <div className="w-full rounded-xl border border-red-100 bg-white p-4">
      <label className="flex flex-col gap-2 text-sm text-gray-700">
        メールアドレス
        <input
          type="email"
          defaultValue="sample@"
          className="h-11 rounded-lg border border-red-400 bg-red-50 px-3 text-sm text-gray-900 outline-none"
        />
      </label>

      <p className="mt-2 text-sm text-red-600">正しいメールアドレスを入力してください。</p>
    </div>
  );
};
