import type { MotionProps } from "./motion";
export type ImageAnimationProps = Omit<MotionProps, "children"> & { src: string; alt: string };
