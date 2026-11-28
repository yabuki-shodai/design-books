import Link from "next/link";

export const UnderlineLink = () => {
  return (
    <Link
      href="#"
      className="text-sm font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 transition hover:text-sky-800"
    >
      利用規約を確認する
    </Link>
  );
};
