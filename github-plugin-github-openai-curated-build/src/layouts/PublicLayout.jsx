import { Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Button } from "../components/Button.jsx";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Preventive Maintenance", "/preventive-maintenance"],
  ["Mobile Truck Repair", "/mobile-truck-repair"],
  ["Fleet Accounts", "/fleet-accounts"],
  ["Parts Sourcing", "/parts-sourcing"],
  ["Fleet Detailing", "/fleet-detailing"],
  ["Contact", "/contact"],
];

export function PublicLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-steel bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link className="flex items-center gap-3" to="/">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-navy text-white">
              <ShieldCheck size={24} />
            </span>
            <span>
              <span className="block text-base font-bold text-navy">Alghani Fleet</span>
              <span className="block text-xs font-semibold uppercase tracking-widest text-steel-dark">
                Services
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map(([label, to]) => (
              <NavLink
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-accent-soft text-accent" : "text-navy hover:bg-slate-100"
                  }`
                }
                key={to}
                to={to}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Button to="/portal" variant="secondary">Portal</Button>
            <Button to="/contact">
              <PhoneCall size={18} /> Request Service
            </Button>
          </div>
          <button
            aria-label="Toggle navigation"
            className="focus-ring rounded-md p-2 text-navy lg:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-steel bg-white px-4 py-4 lg:hidden">
            <nav className="grid gap-1">
              {links.map(([label, to]) => (
                <NavLink className="rounded-md px-3 py-3 font-semibold text-navy" key={to} to={to}>
                  {label}
                </NavLink>
              ))}
              <Button className="mt-2" to="/portal">Customer Portal</Button>
            </nav>
          </div>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-lg font-bold">Alghani Fleet Services</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Preventive maintenance, mobile truck repair, parts sourcing, and detailing for
              commercial fleets across Northern Virginia.
            </p>
          </div>
          <div>
            <p className="font-semibold">Service Area</p>
            <p className="mt-3 text-sm text-slate-300">Fairfax, Loudoun, Prince William, Arlington, Alexandria, and nearby fleet yards.</p>
          </div>
          <div>
            <p className="font-semibold">Operations</p>
            <p className="mt-3 text-sm text-slate-300">Mon-Fri 7:00 AM-6:00 PM</p>
            <p className="mt-1 text-sm text-slate-300">admin@alghanifleet.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
