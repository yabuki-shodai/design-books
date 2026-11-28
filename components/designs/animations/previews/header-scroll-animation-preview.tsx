import { HeaderScrollAnimation } from "../header-scroll-animation";
import { SampleHeader, CompanyCopy, ServiceContent } from "./preview-parts";
export function HeaderScrollAnimationPreview() {
  return (
    <HeaderScrollAnimation header={<SampleHeader />}>
      <CompanyCopy />
      <div className="mt-[65svh]">
        <ServiceContent title="次の仕事へ、自然につながる。" />
      </div>
    </HeaderScrollAnimation>
  );
}
