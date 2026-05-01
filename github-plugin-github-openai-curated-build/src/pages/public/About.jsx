import { SectionHeader } from "../../components/SectionHeader.jsx";

export function About() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <SectionHeader eyebrow="About" title="Built for operators who measure cost by uptime.">
          Alghani Fleet Services supports businesses throughout Northern Virginia with practical,
          well-documented maintenance programs that keep vehicles safe, compliant, and available.
        </SectionHeader>
        <div className="grid gap-5">
          {["Clear PM planning by unit", "Responsive mobile repair support", "Customer records with invoices and service history"].map((item) => (
            <div className="rounded-lg border border-steel bg-slate-50 p-6" key={item}>
              <p className="text-lg font-bold text-navy">{item}</p>
              <p className="mt-2 text-steel-dark">
                Account teams get the service visibility they need without sorting through emails,
                paper invoices, or disconnected spreadsheets.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
