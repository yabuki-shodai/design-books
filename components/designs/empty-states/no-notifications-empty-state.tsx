export const NoNotificationsEmptyState = () => {
  return (
    <div className="flex w-full flex-col items-center rounded-xl border border-gray-200 bg-white px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-lg text-blue-500">
        🔔
      </div>
      <p className="mt-4 text-base font-medium text-gray-900">新しいお知らせはありません</p>
      <p className="mt-2 text-sm leading-6 text-gray-500">
        メンテナンス情報や更新のお知らせが届くと、ここに表示されます。
      </p>
    </div>
  );
};
