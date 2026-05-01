import { CheckCircle2 } from "lucide-react";
import { Button } from "../../components/Button.jsx";
import { SectionHeader } from "../../components/SectionHeader.jsx";

export function ServicePage({ eyebrow, title, description, highlights }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <SectionHeader eyebrow={eyebrow} title={title}>
            {description}
          </SectionHeader>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/contact">Request Service</Button>
            <Button to="/portal" variant="secondary">Customer Portal</Button>
          </div>
        </div>
        <div className="rounded-lg border border-steel bg-slate-50 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">What is included</p>
          <div className="mt-5 grid gap-4">
            {highlights.map((item) => (
              <div className="flex gap-3" key={item}>
                <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={20} />
                <p className="font-semibold text-navy">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
