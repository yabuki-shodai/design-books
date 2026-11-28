import { SvgLineDrawing, type SvgLineDrawingProps } from "./svg-line-drawing";
export function LogoDrawingAnimation(props: SvgLineDrawingProps) {
  return <SvgLineDrawing duration={2200} {...props} />;
}
