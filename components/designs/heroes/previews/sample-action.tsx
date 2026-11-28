import { DemoAction } from "./demo-action";
export function SampleAction({
  label,
  title,
  description,
  form = false,
  staticPreview = false,
}: {
  label: string;
  title: string;
  description: string;
  form?: boolean;
  staticPreview?: boolean;
}) {
  return staticPreview ? (
    <span className="hj-demo-action">
      {label}
      <span aria-hidden="true">→</span>
    </span>
  ) : (
    <DemoAction label={label} title={title} description={description} form={form} />
  );
}
