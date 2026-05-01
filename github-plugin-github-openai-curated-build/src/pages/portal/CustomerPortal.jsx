import { Download, FileText, LogOut, Plus, Truck, Wrench } from "lucide-react";
import { Button } from "../../components/Button.jsx";
import { DataTable } from "../../components/DataTable.jsx";
import { MetricCard } from "../../components/MetricCard.jsx";
import { StatusBadge } from "../../components/StatusBadge.jsx";
import { customers, invoices, serviceLogs, serviceRequests, vehicles } from "../../data/seed.js";
import { formatDate, getPmSummary } from "../../lib/pm.js";

export function CustomerPortal() {
  const customer = customers[0];
  const fleet = vehicles.filter((vehicle) => vehicle.customerId === customer.id);
  const customerInvoices = invoices.filter((invoice) => invoice.customerId === customer.id);
  const openRequests = serviceRequests.filter((request) => request.customerId === customer.id);
  const selectedVehicle = fleet[0];
  const pm = getPmSummary(selectedVehicle, serviceLogs);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-steel bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">Customer Portal</p>
            <h1 className="mt-1 text-2xl font-bold text-navy">{customer.companyName}</h1>
            <p className="mt-1 text-sm text-steel-dark">Signed in as {customer.contactName} | {customer.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary"><Plus size={18} /> New Request</Button>
            <Button to="/" variant="ghost"><LogOut size={18} /> Exit</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard icon={Truck} label="Fleet Vehicles" value={fleet.length} detail="Visible only for this customer account" />
          <MetricCard icon={Wrench} label="Last Completed PM" value={pm.lastCompletedPm.replace(" on ", "\n")} detail={selectedVehicle.unitNumber} />
          <MetricCard icon={FileText} label="Next Scheduled PM" value={pm.nextScheduledPm} detail={`Due ${pm.nextDueDate}`} />
          <MetricCard icon={Download} label="Invoices" value={customerInvoices.length} detail="PDF downloads available" />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="mb-4 text-xl font-bold text-navy">Fleet</h2>
            <DataTable
              columns={[
                { key: "unitNumber", label: "Unit" },
                { key: "vin", label: "VIN" },
                { key: "pmStatus", label: "PM Status", render: (row) => <StatusBadge status={row.pmStatus} /> },
                { key: "nextPmType", label: "Next PM", render: (row) => `PM ${row.nextPmType}` },
                { key: "nextDueDate", label: "Due Date", render: (row) => formatDate(row.nextDueDate) },
              ]}
              rows={fleet}
            />
          </div>
          <aside className="rounded-lg border border-steel bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">Vehicle Detail</p>
            <h2 className="mt-2 text-2xl font-bold text-navy">{selectedVehicle.unitNumber}</h2>
            <dl className="mt-5 grid gap-4 text-sm">
              <Detail label="VIN" value={selectedVehicle.vin} />
              <Detail label="Mileage" value={selectedVehicle.mileage.toLocaleString()} />
              <Detail label="Last completed PM" value={pm.lastCompletedPm} />
              <Detail label="Next scheduled PM" value={pm.nextScheduledPm} />
              <Detail label="Next due date" value={pm.nextDueDate} />
            </dl>
          </aside>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-xl font-bold text-navy">Service History</h2>
            <DataTable
              columns={[
                { key: "title", label: "Service" },
                { key: "vehicleId", label: "Vehicle", render: (row) => unitFor(row.vehicleId) },
                { key: "pmType", label: "PM Type", render: (row) => `PM ${row.pmType}` },
                { key: "completedAt", label: "Completed", render: (row) => formatDate(row.completedAt) },
              ]}
              rows={serviceLogs.filter((log) => log.customerId === customer.id)}
            />
          </div>
          <div>
            <h2 className="mb-4 text-xl font-bold text-navy">Invoices</h2>
            <DataTable
              columns={[
                { key: "number", label: "Invoice" },
                { key: "amount", label: "Amount", render: (row) => `$${row.amount.toLocaleString()}` },
                { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
                {
                  key: "pdfPath",
                  label: "PDF",
                  render: (row) => (
                    <button className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-bold text-accent">
                      <Download size={16} /> Download
                    </button>
                  ),
                },
              ]}
              rows={customerInvoices}
            />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold text-navy">Service Requests</h2>
          <DataTable
            columns={[
              { key: "title", label: "Request" },
              { key: "vehicleId", label: "Vehicle", render: (row) => unitFor(row.vehicleId) },
              { key: "priority", label: "Priority", render: (row) => <StatusBadge status={row.priority} /> },
              { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
              { key: "requestedAt", label: "Requested", render: (row) => formatDate(row.requestedAt) },
            ]}
            rows={openRequests}
          />
        </section>
      </main>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <dt className="font-semibold text-steel-dark">{label}</dt>
      <dd className="mt-1 font-bold text-navy">{value}</dd>
    </div>
  );
}

function unitFor(vehicleId) {
  return vehicles.find((vehicle) => vehicle.id === vehicleId)?.unitNumber ?? "Unassigned";
}
