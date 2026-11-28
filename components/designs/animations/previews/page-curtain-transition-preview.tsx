import { PageCurtainTransition } from "../page-curtain-transition";
import {
  PreviewFrame,
  CompanyCopy,
  Photo,
  ProductScreen,
  ServiceContent,
  sampleImages,
} from "./preview-parts";
export function PageCurtainTransitionPreview() {
  return (
    <PreviewFrame wide>
      <PageCurtainTransition
        pages={[
          { label: "会社紹介", content: <CompanyCopy /> },
          {
            label: "サービス",
            content: (
              <div className="grid items-center gap-8 md:grid-cols-2">
                <ServiceContent />
                <ProductScreen compact />
              </div>
            ),
          },
          {
            label: "チーム",
            content: (
              <div>
                <h2 className="mb-6 text-2xl font-semibold">一人ひとりの力を、未来へ。</h2>
                <div className="aspect-[16/7] overflow-hidden rounded-lg">
                  <Photo src={sampleImages[2]} />
                </div>
              </div>
            ),
          },
        ]}
      />
    </PreviewFrame>
  );
}
