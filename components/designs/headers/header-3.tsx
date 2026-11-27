import Link from "next/link";

const navigationItems = [
  { href: "/company", label: "企業情報" },
  { href: "/service", label: "事業内容" },
  { href: "/news", label: "ニュース" },
  { href: "/recruit", label: "採用情報" },
];

export const Header3 = () => {
  return (
    <header className="w-full border border-gray-200 bg-white px-6 py-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-lg font-semibold text-gray-900">SDI株式会社</p>
          </div>

          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-md border border-gray-200 px-3 text-sm text-gray-700 transition hover:bg-gray-50 lg:hidden"
          >
            メニュー
          </button>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
          <nav className="hidden items-center gap-6 text-sm text-gray-600 lg:flex">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-gray-900">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center rounded-md border border-gray-200 px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              お問い合わせ
            </Link>
            <Link
              href="/download"
              className="inline-flex h-10 items-center justify-center rounded-md bg-emerald-600 px-4 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              資料請求
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
