import { Building2, FileText, ShieldCheck } from "lucide-react";
import { Button } from "../../components/Button.jsx";
import { SectionHeader } from "../../components/SectionHeader.jsx";

export function FleetAccounts() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Fleet Accounts" title="One account view for vehicles, service, PM, requests, and invoices.">
          Admins manage access, vehicles, notes, requests, invoice PDFs, and PM schedules while
          customers see only their own company data.
        </SectionHeader>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [Building2, "Company-level access", "Map users to a customer account with admin or customer roles."],
            [ShieldCheck, "Fleet PM status", "Track up to date, due soon, overdue, and initial PM needed states."],
            [FileText, "Invoice storage", "Upload invoice PDFs and make downloads available in the portal."],
          ].map(([Icon, title, text]) => (
            <div className="rounded-lg border border-steel bg-slate-50 p-6" key={title}>
              <Icon className="text-accent" />
              <h3 className="mt-5 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-3 text-steel-dark">{text}</p>
            </div>
          ))}
        </div>
        <Button className="mt-10" to="/contact">Start Fleet Account</Button>
      </div>
    </section>
  );
}
