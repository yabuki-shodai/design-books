import Link from "next/link";

export const ButtonLink = () => {
  return (
    <Link
      href="#"
      className="inline-flex items-center justify-center rounded-full bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
    >
      申し込みページへ進む
    </Link>
  );
};
