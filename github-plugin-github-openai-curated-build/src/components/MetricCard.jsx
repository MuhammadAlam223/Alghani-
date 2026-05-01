export function MetricCard({ label, value, detail, icon: Icon }) {
  return (
    <div className="rounded-lg border border-steel bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-steel-dark">{label}</p>
          <p className="mt-2 text-3xl font-bold text-navy">{value}</p>
        </div>
        {Icon && (
          <span className="rounded-md bg-accent-soft p-3 text-accent">
            <Icon size={22} />
          </span>
        )}
      </div>
      {detail && <p className="mt-3 text-sm text-steel-dark">{detail}</p>}
    </div>
  );
}
