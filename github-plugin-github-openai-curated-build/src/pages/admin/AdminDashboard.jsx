import { CalendarClock, FileUp, Shield, Truck, Users, Wrench } from "lucide-react";
import { DataTable } from "../../components/DataTable.jsx";
import { MetricCard } from "../../components/MetricCard.jsx";
import { StatusBadge } from "../../components/StatusBadge.jsx";
import { customers, invoices, serviceLogs, serviceRequests, vehicles } from "../../data/seed.js";
import { formatDate } from "../../lib/pm.js";

const navItems = ["Customers", "Vehicles", "Service Logs", "Invoices", "Requests", "Access"];

export function AdminDashboard() {
  const customer = customers[0];
  const overdueCount = vehicles.filter((vehicle) => vehicle.pmStatus === "overdue").length;
  const dueSoonCount = vehicles.filter((vehicle) => vehicle.pmStatus === "due_soon").length;

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-steel bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-200">Admin Dashboard</p>
            <h1 className="mt-1 text-2xl font-bold">Alghani Fleet Operations</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {["super admin", "admin"].map((role) => (
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold" key={role}>
                {role}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr] lg:px-8">
        <aside className="h-fit rounded-lg border border-steel bg-white p-3 shadow-sm">
          {navItems.map((item) => (
            <a className="block rounded-md px-3 py-3 text-sm font-semibold text-navy hover:bg-accent-soft" href={`#${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
              {item}
            </a>
          ))}
        </aside>

        <main className="grid gap-8">
          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard icon={Users} label="Customers" value={customers.length} detail="Fleet accounts under management" />
            <MetricCard icon={Truck} label="Vehicles" value={vehicles.length} detail={`${dueSoonCount} due soon, ${overdueCount} overdue`} />
            <MetricCard icon={Wrench} label="Service Logs" value={serviceLogs.length} detail="Completed records in timeline" />
            <MetricCard icon={CalendarClock} label="Requests" value={serviceRequests.length} detail="New and scheduled work" />
          </section>

          <section id="customers">
            <PanelTitle title="Manage Customers" />
            <DataTable
              columns={[
                { key: "companyName", label: "Company" },
                { key: "contactName", label: "Contact" },
                { key: "email", label: "Email" },
                { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
              ]}
              rows={customers}
            />
          </section>

          <section id="vehicles">
            <PanelTitle title="Manage Vehicles" />
            <DataTable
              columns={[
                { key: "unitNumber", label: "Unit" },
                { key: "vin", label: "VIN" },
                { key: "mileage", label: "Mileage", render: (row) => row.mileage.toLocaleString() },
                { key: "pmStatus", label: "Status", render: (row) => <StatusBadge status={row.pmStatus} /> },
                { key: "nextPmType", label: "Next PM", render: (row) => `PM ${row.nextPmType}` },
                { key: "nextDueDate", label: "Due Date", render: (row) => formatDate(row.nextDueDate) },
              ]}
              rows={vehicles}
            />
          </section>

          <section id="service-logs">
            <PanelTitle title="Manage Service Logs" />
            <DataTable
              columns={[
                { key: "title", label: "Service" },
                { key: "vehicleId", label: "Vehicle", render: (row) => unitFor(row.vehicleId) },
                { key: "pmType", label: "PM Type", render: (row) => `PM ${row.pmType}` },
                { key: "completedAt", label: "Completed", render: (row) => formatDate(row.completedAt) },
                { key: "mileage", label: "Mileage", render: (row) => row.mileage.toLocaleString() },
              ]}
              rows={serviceLogs}
            />
          </section>

          <section id="invoices">
            <PanelTitle icon={FileUp} title="Manage Invoices and PDF Uploads" />
            <DataTable
              columns={[
                { key: "number", label: "Invoice" },
                { key: "vehicleId", label: "Vehicle", render: (row) => unitFor(row.vehicleId) },
                { key: "amount", label: "Amount", render: (row) => `$${row.amount.toLocaleString()}` },
                { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
                { key: "pdfPath", label: "PDF Path" },
              ]}
              rows={invoices}
            />
          </section>

          <section id="requests">
            <PanelTitle title="Manage Service Requests" />
            <DataTable
              columns={[
                { key: "title", label: "Request" },
                { key: "vehicleId", label: "Vehicle", render: (row) => unitFor(row.vehicleId) },
                { key: "priority", label: "Priority", render: (row) => <StatusBadge status={row.priority} /> },
                { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
                { key: "requestedAt", label: "Requested", render: (row) => formatDate(row.requestedAt) },
              ]}
              rows={serviceRequests}
            />
          </section>

          <section id="access" className="rounded-lg border border-steel bg-white p-6 shadow-sm">
            <PanelTitle icon={Shield} title="Manage Admin and Customer Access" />
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <AccessCard role="super_admin" text="Full platform access, role management, all customer accounts." />
              <AccessCard role="admin" text="Operational access for customers, vehicles, logs, invoices, and requests." />
              <AccessCard role="customer" text={`${customer.companyName} users can only view their own company data.`} />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function PanelTitle({ title, icon: Icon }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      {Icon && <Icon className="text-accent" size={22} />}
      <h2 className="text-xl font-bold text-navy">{title}</h2>
    </div>
  );
}

function AccessCard({ role, text }) {
  return (
    <div className="rounded-lg border border-steel bg-slate-50 p-5">
      <p className="font-bold text-navy">{role}</p>
      <p className="mt-2 text-sm leading-6 text-steel-dark">{text}</p>
    </div>
  );
}

function unitFor(vehicleId) {
  return vehicles.find((vehicle) => vehicle.id === vehicleId)?.unitNumber ?? "Unassigned";
}
