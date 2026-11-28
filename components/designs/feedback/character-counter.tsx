export function CharacterCounter({
  value = "",
  max = 200,
  id,
  className = "",
}: { value?: string; max?: number; id?: string; className?: string } = {}) {
  const count = Array.from(value).length;
  const limit = Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 200;
  return (
    <p
      id={id}
      role="status"
      className={`text-right text-xs tabular-nums ${count > limit ? "text-red-700" : "text-neutral-500"} ${className}`}
    >
      {count.toLocaleString()} / {limit.toLocaleString()}文字
      {count > limit && <span className="ml-2">{count - limit}文字超過しています</span>}
    </p>
  );
}
