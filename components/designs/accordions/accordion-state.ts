export function toggleAccordionIds<T extends string>(
  current: readonly T[],
  id: T,
  {
    mode = "multiple",
    collapsible = true,
  }: { mode?: "single" | "multiple"; collapsible?: boolean } = {},
): T[] {
  if (current.includes(id)) {
    return !collapsible && current.length === 1
      ? [...current]
      : current.filter((value) => value !== id);
  }
  return mode === "single" ? [id] : [...current, id];
}
