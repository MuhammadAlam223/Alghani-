import { Navigate, Route, Routes } from "react-router-dom";
import { PublicLayout } from "./layouts/PublicLayout.jsx";
import { AdminDashboard } from "./pages/admin/AdminDashboard.jsx";
import { About } from "./pages/public/About.jsx";
import { Contact } from "./pages/public/Contact.jsx";
import { FleetAccounts } from "./pages/public/FleetAccounts.jsx";
import { Home } from "./pages/public/Home.jsx";
import { ServicePage } from "./pages/public/ServicePage.jsx";
import { CustomerPortal } from "./pages/portal/CustomerPortal.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route
          path="preventive-maintenance"
          element={
            <ServicePage
              eyebrow="Preventive Maintenance"
              title="PM programs that save cash by preventing downtime."
              description="Structured PM keeps trucks moving, catches wear before it becomes a road call, protects DOT readiness, and makes maintenance spend predictable."
              highlights={[
                "PM sequence tracking: A -> B -> A -> B -> A -> C -> A -> D",
                "Next due dates and internal fleet notes",
                "Mobile on-site service for Northern Virginia yards",
              ]}
            />
          }
        />
        <Route
          path="mobile-truck-repair"
          element={
            <ServicePage
              eyebrow="Mobile Truck Repair"
              title="On-site repairs for work trucks, TMAs, and fleet vehicles."
              description="Reduce tow bills and missed shifts with mobile diagnostics, minor repairs, lighting, brakes, batteries, fluids, and safety checks performed where your fleet parks."
              highlights={["Fast dispatch windows", "Fleet-yard service", "Repair notes attached to each unit"]}
            />
          }
        />
        <Route path="fleet-accounts" element={<FleetAccounts />} />
        <Route
          path="parts-sourcing"
          element={
            <ServicePage
              eyebrow="Parts Sourcing"
              title="Hard-to-find commercial parts without the hunt."
              description="We source, quote, and track fleet parts so your team is not stuck chasing vendors when a unit should be earning."
              highlights={["Vendor coordination", "OEM and aftermarket options", "Parts notes tied to vehicles"]}
            />
          }
        />
        <Route
          path="fleet-detailing"
          element={
            <ServicePage
              eyebrow="Fleet Detailing"
              title="Clean, professional vehicles that represent your crews well."
              description="Fleet detailing programs keep cabs, bodies, and high-visibility equipment presentable, safer to inspect, and easier to maintain."
              highlights={["Recurring detailing plans", "Cab and exterior packages", "Yard-based scheduling"]}
            />
          }
        />
        <Route path="contact" element={<Contact />} />
      </Route>
      <Route path="admin" element={<AdminDashboard />} />
      <Route path="portal" element={<CustomerPortal />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
