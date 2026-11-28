import { NavigationUnderlineAnimation } from "../navigation-underline-animation";
import { PreviewFrame, CompanyCopy } from "./preview-parts";
export function NavigationUnderlineAnimationPreview() {
  return (
    <PreviewFrame>
      <NavigationUnderlineAnimation items={["会社紹介", "サービス", "採用情報"]} />
      <div className="mt-10">
        <CompanyCopy compact />
      </div>
    </PreviewFrame>
  );
}
