type Props = {
  direction: "left" | "right";
  color: string;
};

export const Arrow = ({ direction, color }: Props) => {
  if (direction === "left") {
    return <span className={`text-3xl font-bold ${color}`}>＜</span>;
  }

  return <span className={`text-3xl font-bold ${color}`}>＞</span>;
};
