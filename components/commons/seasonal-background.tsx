import type { ReactNode } from "react";
import {
  SnowBackground,
  FlowerBackground,
  FireworksBackground,
  NightSkyBackground,
} from "@/components/designs/backgrounds";
import { getSeason } from "@/utils/date/get-season";

const backgrounds = {
  spring: FlowerBackground,
  summer: FireworksBackground,
  autumn: NightSkyBackground,
  winter: SnowBackground,
};

type Props = {
  children: ReactNode;
};

export function SeasonalBackground({ children }: Props) {
  const Background = backgrounds[getSeason()];

  return <Background>{children}</Background>;
}
