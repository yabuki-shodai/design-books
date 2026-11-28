import { ArticleLayout } from "../article-layout";
import { PreviewBlock, PreviewFrame, PreviewLines } from "./preview-parts";

export function ArticleLayoutPreview() {
  return (
    <PreviewFrame label="記事ページレイアウト">
      <ArticleLayout
        header={
          <div className="space-y-3">
            <PreviewBlock className="h-6 w-4/5" />
            <PreviewBlock className="h-2 w-1/3" />
          </div>
        }
        sidebar={
          <div className="space-y-6">
            <PreviewBlock className="h-20" />
            <PreviewLines count={4} />
          </div>
        }
      >
        <div className="space-y-6">
          <PreviewLines count={4} />
          <PreviewBlock className="h-28" />
          <PreviewLines count={5} />
        </div>
      </ArticleLayout>
    </PreviewFrame>
  );
}
