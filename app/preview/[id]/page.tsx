import { notFound } from "next/navigation";
import { designs } from "@/data/designs";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return designs.map(({ id }) => ({ id }));
}

export default async function PreviewPage({ params }: Props) {
  const { id } = await params;

  const design = designs.find((item) => item.id === id);

  if (!design) notFound();

  const Preview = design.preview;

  return (
    <main
      className={
        design.fullWidth
          ? "min-h-dvh bg-white"
          : "flex min-h-dvh items-center justify-center bg-white p-6"
      }
    >
      {design.category === "card" ? (
        <div className="grid w-full max-w-6xl grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <div key={index} className="min-w-0">
              <Preview />
            </div>
          ))}
        </div>
      ) : (
        <Preview />
      )}
    </main>
  );
}
