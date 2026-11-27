export const UnderlineFocusInput = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <label className="flex flex-col gap-2 text-sm text-gray-700">
        URL
        <input
          type="url"
          placeholder="https://example.com"
          className="h-11 border-b-2 border-gray-300 bg-transparent px-1 text-sm text-gray-900 outline-none transition focus:border-blue-500"
        />
      </label>
    </div>
  );
};
