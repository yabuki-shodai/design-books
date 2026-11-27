export const ExternalLink = () => {
  return (
    <a
      href="/"
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 transition hover:text-sky-800"
    >
      ご利用ガイドを見る
      <span aria-hidden="true" className="text-xs">
        ↗
      </span>
    </a>
  );
};
