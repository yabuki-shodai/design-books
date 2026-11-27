import Link from "next/link";

export const ArrowLink = () => {
  return (
    <Link
      href="#"
      className="inline-flex items-center gap-2 text-sm font-medium text-gray-800 transition hover:text-sky-700"
    >
      詳細を見る
      <span aria-hidden="true">→</span>
    </Link>
  );
};
