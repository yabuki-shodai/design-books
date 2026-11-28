export function progressValue(value: number | undefined, max = 100) {
  const maximum = Number.isFinite(max) && max > 0 ? max : 100;
  const current =
    value === undefined || !Number.isFinite(value)
      ? undefined
      : Math.max(0, Math.min(maximum, value));
  return {
    max: maximum,
    value: current,
    percent: current === undefined ? undefined : Math.round((current / maximum) * 100),
  };
}
