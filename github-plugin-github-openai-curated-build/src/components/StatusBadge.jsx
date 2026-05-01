const statusStyles = {
  up_to_date: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  due_soon: "bg-amber-50 text-amber-700 ring-amber-200",
  overdue: "bg-red-50 text-red-700 ring-red-200",
  initial_pm_needed: "bg-slate-100 text-slate-700 ring-slate-300",
  active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  open: "bg-blue-50 text-blue-700 ring-blue-200",
  scheduled: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  new: "bg-sky-50 text-sky-700 ring-sky-200",
  high: "bg-red-50 text-red-700 ring-red-200",
  normal: "bg-slate-100 text-slate-700 ring-slate-300",
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusStyles[status] ?? statusStyles.normal}`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
