export const LabeledDivider = () => {
  return (
    <div className="flex w-full items-center gap-4">
      <div className="h-px flex-1 bg-gray-200" />
      <span className="text-sm text-gray-500">または</span>
      <div className="h-px flex-1 bg-gray-200" />
    </div>
  );
};
