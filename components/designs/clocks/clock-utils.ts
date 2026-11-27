export const padTime = (value: number) => {
  return value.toString().padStart(2, "0");
};

export const formatTime = (date: Date) => {
  return `${padTime(date.getHours())}:${padTime(date.getMinutes())}:${padTime(date.getSeconds())}`;
};

export const formatMinutesAndSeconds = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${padTime(minutes)}:${padTime(seconds)}`;
};
