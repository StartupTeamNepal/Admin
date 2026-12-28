export default function SettingsCard({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-neutral-100 p-2.5">
            <Icon size={21} className="text-black" />
          </div>
          <div>
            <h2 className="font-semibold text-neutral-950">{title}</h2>
            <p className="mt-0.5 text-xs text-neutral-500">{description}</p>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}