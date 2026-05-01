import { ArrowRight, CalendarCheck, Clock, FileText, Wrench } from "lucide-react";
import { Button } from "../../components/Button.jsx";
import { MetricCard } from "../../components/MetricCard.jsx";
import { SectionHeader } from "../../components/SectionHeader.jsx";

const services = [
  ["Preventive Maintenance", "Scheduled PM keeps failures from becoming dispatch emergencies.", "/preventive-maintenance"],
  ["Mobile Truck Repair", "On-site repair for trucks, TMAs, and equipment in Northern Virginia.", "/mobile-truck-repair"],
  ["Fleet Accounts", "Consolidated service history, invoices, requests, and PM planning.", "/fleet-accounts"],
  ["Parts Sourcing", "Parts sourcing and quote support for commercial fleet needs.", "/parts-sourcing"],
];

export function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(42,125,225,0.24),transparent_55%)]" />
        <div className="relative mx-auto grid min-h-[660px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <div className="reveal">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">Northern Virginia Fleet Care</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight md:text-6xl">
              Alghani Fleet Services
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-200">
              Premium maintenance, mobile repair, parts sourcing, and fleet account management
              for commercial operators that cannot afford idle vehicles.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/contact">Request Service <ArrowRight size={18} /></Button>
              <Button to="/fleet-accounts" variant="secondary">Open Fleet Account</Button>
            </div>
          </div>
          <div className="reveal rounded-lg border border-white/15 bg-white/10 p-5 shadow-soft backdrop-blur">
            <div className="grid gap-4">
              <MetricCard icon={CalendarCheck} label="PM Visibility" value="A/B/C/D" detail="Sequence, last PM, next PM, and due date per vehicle." />
              <MetricCard icon={Clock} label="Downtime Control" value="Planned" detail="Catch service issues before they interrupt scheduled work." />
              <MetricCard icon={FileText} label="Account Records" value="Online" detail="Invoices, PDFs, history, and requests in one portal." />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Service Platform"
            title="A sharper operating layer for commercial fleet maintenance."
          >
            PM is cheaper than emergency repair because it turns unknown failure into scheduled work:
            less towing, fewer missed crews, better parts planning, longer component life, and cleaner
            maintenance records for every unit.
          </SectionHeader>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map(([title, text, to]) => (
              <a className="group rounded-lg border border-steel bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft" href={to} key={title}>
                <Wrench className="text-accent" />
                <h3 className="mt-5 text-lg font-bold text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-steel-dark">{text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent">
                  Learn more <ArrowRight size={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
