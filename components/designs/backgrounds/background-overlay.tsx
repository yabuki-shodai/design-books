import type { ReactNode } from "react";

export type BackgroundProps = {
  children?: ReactNode;
};

export const BackgroundOverlay = ({ children }: BackgroundProps) => {
  if (!children) {
    return null;
  }

  return <div className="absolute inset-0 z-10 p-6">{children}</div>;
};
