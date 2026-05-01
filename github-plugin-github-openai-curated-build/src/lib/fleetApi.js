import { customers, invoices, serviceLogs, serviceRequests, vehicles } from "../data/seed.js";
import { supabase } from "./supabase.js";

export async function getAdminOverview() {
  if (!supabase) {
    return { customers, vehicles, serviceLogs, invoices, serviceRequests };
  }

  const [customerRows, vehicleRows, logRows, invoiceRows, requestRows] = await Promise.all([
    supabase.from("customers").select("*").order("company_name"),
    supabase.from("vehicles").select("*").order("unit_number"),
    supabase.from("service_logs").select("*").order("completed_at", { ascending: false }),
    supabase.from("invoices").select("*").order("issued_at", { ascending: false }),
    supabase.from("service_requests").select("*").order("requested_at", { ascending: false }),
  ]);

  return {
    customers: unwrap(customerRows).map(fromCustomerRow),
    vehicles: unwrap(vehicleRows).map(fromVehicleRow),
    serviceLogs: unwrap(logRows).map(fromServiceLogRow),
    invoices: unwrap(invoiceRows).map(fromInvoiceRow),
    serviceRequests: unwrap(requestRows).map(fromServiceRequestRow),
  };
}

export async function getCustomerPortalData(customerId) {
  if (!supabase) {
    return {
      customer: customers.find((customer) => customer.id === customerId) ?? customers[0],
      vehicles: vehicles.filter((vehicle) => vehicle.customerId === customerId),
      serviceLogs: serviceLogs.filter((log) => log.customerId === customerId),
      invoices: invoices.filter((invoice) => invoice.customerId === customerId),
      serviceRequests: serviceRequests.filter((request) => request.customerId === customerId),
    };
  }

  const [customerRow, vehicleRows, logRows, invoiceRows, requestRows] = await Promise.all([
    supabase.from("customers").select("*").eq("id", customerId).single(),
    supabase.from("vehicles").select("*").eq("customer_id", customerId).order("unit_number"),
    supabase.from("service_logs").select("*").eq("customer_id", customerId).order("completed_at", { ascending: false }),
    supabase.from("invoices").select("*").eq("customer_id", customerId).order("issued_at", { ascending: false }),
    supabase.from("service_requests").select("*").eq("customer_id", customerId).order("requested_at", { ascending: false }),
  ]);

  return {
    customer: fromCustomerRow(unwrap(customerRow)),
    vehicles: unwrap(vehicleRows).map(fromVehicleRow),
    serviceLogs: unwrap(logRows).map(fromServiceLogRow),
    invoices: unwrap(invoiceRows).map(fromInvoiceRow),
    serviceRequests: unwrap(requestRows).map(fromServiceRequestRow),
  };
}

export async function getInvoiceDownloadUrl(pdfPath) {
  if (!supabase) return "#";
  const { data, error } = await supabase.storage.from("invoice-pdfs").createSignedUrl(pdfPath, 300);
  if (error) throw error;
  return data.signedUrl;
}

function unwrap(result) {
  if (result.error) throw result.error;
  return result.data;
}

function fromCustomerRow(row) {
  return {
    id: row.id,
    companyName: row.company_name,
    contactName: row.contact_name,
    email: row.email,
    phone: row.phone,
    serviceArea: row.service_area,
    status: row.status,
  };
}

function fromVehicleRow(row) {
  return {
    id: row.id,
    customerId: row.customer_id,
    unitNumber: row.unit_number,
    vin: row.vin,
    make: row.make,
    model: row.model,
    year: row.year,
    plate: row.plate,
    mileage: row.mileage,
    pmStatus: row.pm_status,
    nextPmType: row.next_pm_type,
    nextDueDate: row.next_due_date,
    internalNotes: row.internal_notes,
  };
}

function fromServiceLogRow(row) {
  return {
    id: row.id,
    customerId: row.customer_id,
    vehicleId: row.vehicle_id,
    title: row.title,
    pmType: row.pm_type,
    status: row.status,
    mileage: row.mileage,
    completedAt: row.completed_at,
    internalNotes: row.internal_notes,
  };
}

function fromInvoiceRow(row) {
  return {
    id: row.id,
    customerId: row.customer_id,
    vehicleId: row.vehicle_id,
    number: row.number,
    amount: Number(row.amount),
    status: row.status,
    issuedAt: row.issued_at,
    pdfPath: row.pdf_path,
    internalNotes: row.internal_notes,
  };
}

function fromServiceRequestRow(row) {
  return {
    id: row.id,
    customerId: row.customer_id,
    vehicleId: row.vehicle_id,
    title: row.title,
    description: row.description,
    priority: row.priority,
    status: row.status,
    requestedAt: row.requested_at,
    internalNotes: row.internal_notes,
  };
}
