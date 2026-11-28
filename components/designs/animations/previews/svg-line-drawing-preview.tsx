import { SvgLineDrawing } from "../svg-line-drawing";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function SvgLineDrawingPreview() {
  return (
    <PreviewFrame wide>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <CompanyCopy compact />
        <SvgLineDrawing
          paths={[
            "M40 140V70L110 25L180 70V140Z",
            "M75 140V100H120V140",
            "M200 140V50H345V140",
            "M220 75H240M270 75H290M220 100H240M270 100H290",
            "M15 140H380",
          ]}
          label="地域と仕事をつなぐ建物のイラスト"
        />
      </div>
    </PreviewFrame>
  );
}
