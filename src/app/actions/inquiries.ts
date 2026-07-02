"use server";

import { createClient } from "@/lib/supabase/server";

export interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  tripType: string;
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  flightClass: string;
  specialRequests?: string;
  selectedFlightData?: {
    flightNumber: string;
    airline: string;
    price: number;
    departureTime: string;
    arrivalTime: string;
    duration: string;
  } | null;
  status: "pending" | "confirmed" | "in-transit" | "delayed";
  createdAt: string;
  notes?: string;
}

// Map DB snake_case columns → TypeScript camelCase
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRowToInquiry(row: any): Inquiry {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    tripType: row.trip_type,
    from: row.from_airport,
    to: row.to_airport,
    departureDate: row.departure_date,
    returnDate: row.return_date ?? "",
    passengers: row.passengers,
    flightClass: row.flight_class,
    specialRequests: row.special_requests ?? "",
    selectedFlightData: row.selected_flight_data ?? null,
    status: row.status as Inquiry["status"],
    createdAt: row.created_at,
    notes: row.notes ?? "",
  };
}

export async function getInquiries(): Promise<Inquiry[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch inquiries:", error.message);
    return [];
  }

  return (data ?? []).map(mapRowToInquiry);
}

export async function saveInquiry(
  inquiry: Omit<Inquiry, "id" | "createdAt" | "status">
): Promise<Inquiry> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("inquiries")
    .insert({
      full_name: inquiry.fullName,
      email: inquiry.email,
      phone: inquiry.phone,
      trip_type: inquiry.tripType,
      from_airport: inquiry.from,
      to_airport: inquiry.to,
      departure_date: inquiry.departureDate,
      return_date: inquiry.returnDate ?? "",
      passengers: inquiry.passengers,
      flight_class: inquiry.flightClass,
      special_requests: inquiry.specialRequests ?? "",
      selected_flight_data: inquiry.selectedFlightData ?? null,
      notes: inquiry.notes ?? "",
    })
    .select()
    .single();

  if (error || !data) {
    console.error("Failed to save inquiry:", error?.message);
    throw new Error("Failed to save inquiry");
  }

  return mapRowToInquiry(data);
}

export async function updateInquiryStatus(
  id: string,
  status: Inquiry["status"]
): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("inquiries")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Failed to update inquiry status:", error.message);
    return false;
  }
  return true;
}

export async function updateInquiryNotes(
  id: string,
  notes: string
): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("inquiries")
    .update({ notes })
    .eq("id", id);

  if (error) {
    console.error("Failed to update inquiry notes:", error.message);
    return false;
  }
  return true;
}
