export const customers = [
  {
    id: "cus_vr_safety",
    companyName: "VR Safety Services",
    contactName: "Kumar",
    email: "kumar@vrtrafficsolutions.com",
    phone: "(703) 555-0186",
    serviceArea: "Northern Virginia",
    status: "active",
  },
];

export const vehicles = [
  ["TMA-01-INTL", "1HTMMMML2HH640745", "up_to_date", "A", "2026-06-15"],
  ["TMA-02-HINO", "5PVNJ8JR3J4S51393", "due_soon", "B", "2026-05-17"],
  ["TMA-03-FRTL", "1FVACWFC1SHVY2652", "overdue", "A", "2026-04-18"],
  ["TMA-04-FRTL", "3ALACWFC2TDWK9131", "up_to_date", "C", "2026-07-02"],
  ["TMA-05-FRTL", "1FVACWFC2THWR0487", "initial_pm_needed", "A", null],
  ["TMA-06-FRTL", "1FVACWFC0THWR0486", "due_soon", "D", "2026-05-25"],
].map(([unitNumber, vin, pmStatus, nextPmType, nextDueDate], index) => ({
  id: `veh_${index + 1}`,
  customerId: "cus_vr_safety",
  unitNumber,
  vin,
  make: unitNumber.includes("HINO") ? "Hino" : unitNumber.includes("INTL") ? "International" : "Freightliner",
  model: "TMA",
  year: 2017 + index,
  plate: `VA-${8200 + index}`,
  mileage: 94000 + index * 8200,
  pmStatus,
  nextPmType,
  nextDueDate,
  internalNotes: index === 2 ? "Prioritize PM catch-up and brake inspection." : "",
}));

export const serviceLogs = [
  {
    id: "log_1",
    vehicleId: "veh_1",
    customerId: "cus_vr_safety",
    pmType: "D",
    title: "PM D completed with full DOT checklist",
    completedAt: "2026-03-15",
    mileage: 101240,
    status: "completed",
  },
  {
    id: "log_2",
    vehicleId: "veh_2",
    customerId: "cus_vr_safety",
    pmType: "A",
    title: "PM A oil, lube, fluids, lighting",
    completedAt: "2026-04-02",
    mileage: 89210,
    status: "completed",
  },
  {
    id: "log_3",
    vehicleId: "veh_3",
    customerId: "cus_vr_safety",
    pmType: "B",
    title: "PM B and tire rotation",
    completedAt: "2026-02-11",
    mileage: 117902,
    status: "completed",
  },
  {
    id: "log_4",
    vehicleId: "veh_4",
    customerId: "cus_vr_safety",
    pmType: "A",
    title: "PM A completed mobile on-site",
    completedAt: "2026-04-20",
    mileage: 72400,
    status: "completed",
  },
];

export const invoices = [
  {
    id: "inv_1001",
    customerId: "cus_vr_safety",
    vehicleId: "veh_1",
    number: "AFS-1001",
    amount: 1280,
    status: "paid",
    issuedAt: "2026-03-16",
    pdfPath: "10000000-0000-0000-0000-000000000001/afs-1001.pdf",
  },
  {
    id: "inv_1002",
    customerId: "cus_vr_safety",
    vehicleId: "veh_2",
    number: "AFS-1002",
    amount: 640,
    status: "open",
    issuedAt: "2026-04-03",
    pdfPath: "10000000-0000-0000-0000-000000000001/afs-1002.pdf",
  },
];

export const serviceRequests = [
  {
    id: "req_1",
    customerId: "cus_vr_safety",
    vehicleId: "veh_3",
    title: "Overdue PM and air leak inspection",
    priority: "high",
    status: "scheduled",
    requestedAt: "2026-04-25",
  },
  {
    id: "req_2",
    customerId: "cus_vr_safety",
    vehicleId: "veh_6",
    title: "Mobile PM D appointment",
    priority: "normal",
    status: "new",
    requestedAt: "2026-04-28",
  },
];
