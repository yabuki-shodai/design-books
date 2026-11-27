export const AlertBanner = () => {
  return (
    <div className="w-full rounded-2xl border border-rose-200 bg-rose-50 p-5">
      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-rose-950">
          一部のアカウントで不審なログインを検知しています
        </h2>
        <p className="max-w-2xl text-sm leading-6 text-rose-900/80">
          心当たりのないログイン履歴がある場合は、パスワードの変更と二段階認証の設定をお願いします。
        </p>
      </div>
    </div>
  );
};
