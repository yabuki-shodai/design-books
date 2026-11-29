const segmenter = new Intl.Segmenter("ja", { granularity: "grapheme" });
export function graphemeCount(text: string) {
  return Array.from(segmenter.segment(text)).length;
}
