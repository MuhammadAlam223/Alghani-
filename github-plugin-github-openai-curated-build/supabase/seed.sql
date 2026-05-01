insert into public.customers (id, company_name, contact_name, email, phone, service_area, status)
values (
  '10000000-0000-0000-0000-000000000001',
  'VR Safety Services',
  'Kumar',
  'kumar@vrtrafficsolutions.com',
  '(703) 555-0186',
  'Northern Virginia',
  'active'
);

insert into public.vehicles (
  id, customer_id, unit_number, vin, make, model, year, plate, mileage, pm_status, next_pm_type, next_due_date, internal_notes
)
values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'TMA-01-INTL', '1HTMMMML2HH640745', 'International', 'TMA', 2017, 'VA-8200', 101240, 'up_to_date', 'A', '2026-06-15', null),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'TMA-02-HINO', '5PVNJ8JR3J4S51393', 'Hino', 'TMA', 2018, 'VA-8201', 89210, 'due_soon', 'B', '2026-05-17', null),
  ('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 'TMA-03-FRTL', '1FVACWFC1SHVY2652', 'Freightliner', 'TMA', 2019, 'VA-8202', 117902, 'overdue', 'A', '2026-04-18', 'Prioritize PM catch-up and brake inspection.'),
  ('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000001', 'TMA-04-FRTL', '3ALACWFC2TDWK9131', 'Freightliner', 'TMA', 2020, 'VA-8203', 72400, 'up_to_date', 'C', '2026-07-02', null),
  ('20000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000001', 'TMA-05-FRTL', '1FVACWFC2THWR0487', 'Freightliner', 'TMA', 2021, 'VA-8204', 64580, 'initial_pm_needed', 'A', null, null),
  ('20000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000001', 'TMA-06-FRTL', '1FVACWFC0THWR0486', 'Freightliner', 'TMA', 2022, 'VA-8205', 55120, 'due_soon', 'D', '2026-05-25', null);

insert into public.service_logs (customer_id, vehicle_id, title, pm_type, status, mileage, completed_at, internal_notes)
values
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'PM D completed with full DOT checklist', 'D', 'completed', 101240, '2026-03-15', null),
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000002', 'PM A oil, lube, fluids, lighting', 'A', 'completed', 89210, '2026-04-02', null),
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000003', 'PM B and tire rotation', 'B', 'completed', 117902, '2026-02-11', null),
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000004', 'PM A completed mobile on-site', 'A', 'completed', 72400, '2026-04-20', null);

insert into public.invoices (customer_id, vehicle_id, number, amount, status, issued_at, pdf_path)
values
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'AFS-1001', 1280.00, 'paid', '2026-03-16', '10000000-0000-0000-0000-000000000001/afs-1001.pdf'),
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000002', 'AFS-1002', 640.00, 'open', '2026-04-03', '10000000-0000-0000-0000-000000000001/afs-1002.pdf')
on conflict (number) do nothing;

insert into public.service_requests (customer_id, vehicle_id, title, description, priority, status, requested_at)
values
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000003', 'Overdue PM and air leak inspection', 'Schedule catch-up PM and inspect air leak.', 'high', 'scheduled', '2026-04-25 09:00:00-04'),
  ('10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000006', 'Mobile PM D appointment', 'Request mobile PM D before next crew cycle.', 'normal', 'new', '2026-04-28 10:30:00-04');
