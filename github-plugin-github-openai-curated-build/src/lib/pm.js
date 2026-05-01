export const PM_SEQUENCE = ["A", "B", "A", "B", "A", "C", "A", "D"];

export function getNextPmType(lastPmType = "D") {
  const index = PM_SEQUENCE.indexOf(lastPmType);
  return PM_SEQUENCE[(index + 1 + PM_SEQUENCE.length) % PM_SEQUENCE.length];
}

export function getPmSummary(vehicle, serviceLogs = []) {
  const completed = serviceLogs
    .filter((log) => log.vehicleId === vehicle.id && log.pmType && log.status === "completed")
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

  const last = completed[0] ?? null;
  const nextType = vehicle.nextPmType ?? getNextPmType(last?.pmType);

  return {
    lastCompletedPm: last ? `PM ${last.pmType} on ${formatDate(last.completedAt)}` : "Initial PM needed",
    nextScheduledPm: `PM ${nextType}`,
    nextDueDate: formatDate(vehicle.nextDueDate),
  };
}

export function formatDate(dateString) {
  if (!dateString) return "Not scheduled";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateString}T00:00:00`));
}
