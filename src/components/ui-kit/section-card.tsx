export function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display flex items-center gap-3 text-xl font-bold">
          <span className="h-6 w-1 rounded-full bg-primary" />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
