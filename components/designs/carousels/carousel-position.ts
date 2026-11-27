export function carouselIndex(index: number, count: number, loop = true) {
  if (count <= 0) return 0;
  const value = Number.isFinite(index) ? Math.trunc(index) : 0;
  return loop ? ((value % count) + count) % count : Math.max(0, Math.min(count - 1, value));
}
