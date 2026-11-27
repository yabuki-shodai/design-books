export type Season = "spring" | "summer" | "autumn" | "winter";

export function getSeason(date = new Date()): Season {
  const month = Number(
    new Intl.DateTimeFormat("ja-JP", {
      month: "numeric",
      timeZone: "Asia/Tokyo",
    }).format(date),
  );

  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";

  return "winter";
}
