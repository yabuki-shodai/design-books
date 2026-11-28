import { ProductLayerAnimation } from "../product-layer-animation";
import { PreviewFrame } from "./preview-parts";
export function ProductLayerAnimationPreview() {
  return (
    <PreviewFrame wide>
      <ProductLayerAnimation>
        {["チームのデータ", "ワークフロー", "分析と共有"].map((t, i) => (
          <div data-motion-item key={t} className="rounded-xl border border-teal-200 bg-white p-6">
            <p className="text-xs text-teal-800">LAYER 0{i + 1}</p>
            <h2 className="mt-3 text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-slate-600">
              日々の情報をつなぐ、サービスの構成要素です。
            </p>
          </div>
        ))}
      </ProductLayerAnimation>
    </PreviewFrame>
  );
}
