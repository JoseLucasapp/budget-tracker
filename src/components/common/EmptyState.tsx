export const EmptyState = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div className="rounded-[28px] border border-dashed border-line bg-panel p-8 text-center shadow-card">
      <p className="text-lg font-semibold text-ink">{title}</p>
      <p className="mt-2 text-sm text-fog">{description}</p>
    </div>
  );
};