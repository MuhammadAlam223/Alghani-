import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "../../components/Button.jsx";
import { SectionHeader } from "../../components/SectionHeader.jsx";

export function Contact() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeader eyebrow="Contact" title="Request fleet service in Northern Virginia.">
            Tell us what needs attention and we will route the request into your fleet workflow.
          </SectionHeader>
          <div className="mt-8 grid gap-4 text-steel-dark">
            <p className="flex gap-3"><MapPin className="text-accent" /> Northern Virginia service area</p>
            <p className="flex gap-3"><Phone className="text-accent" /> (703) 555-0148</p>
            <p className="flex gap-3"><Mail className="text-accent" /> service@alghanifleet.com</p>
          </div>
        </div>
        <form className="rounded-lg border border-steel bg-slate-50 p-6 shadow-sm">
          {["Company", "Name", "Email", "Phone"].map((label) => (
            <label className="mb-4 block" key={label}>
              <span className="text-sm font-semibold text-navy">{label}</span>
              <input className="focus-ring mt-2 w-full rounded-md border border-steel bg-white px-4 py-3" />
            </label>
          ))}
          <label className="block">
            <span className="text-sm font-semibold text-navy">Service request</span>
            <textarea className="focus-ring mt-2 min-h-32 w-full rounded-md border border-steel bg-white px-4 py-3" />
          </label>
          <Button className="mt-5" type="button">Submit Request</Button>
        </form>
      </div>
    </section>
  );
}
