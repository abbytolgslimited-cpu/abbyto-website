import { NextResponse } from "next/server";
import { getInquiries, saveInquiry } from "@/app/actions/inquiries";

export async function GET() {
  try {
    const inquiries = await getInquiries();
    return NextResponse.json(inquiries);
  } catch (error) {
    console.error("Fetch inquiries API error:", error);
    return NextResponse.json({ error: "Failed to fetch inquiries" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.fullName || !body.phone || !body.email || !body.from || !body.to || !body.departureDate) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    const saved = await saveInquiry({
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      tripType: body.tripType || "Round Trip",
      from: body.from,
      to: body.to,
      departureDate: body.departureDate,
      returnDate: body.returnDate || "",
      passengers: Number(body.passengers) || 1,
      flightClass: body.flightClass || "Economy",
      specialRequests: body.specialRequests || "",
      selectedFlightData: body.selectedFlightData || null,
      notes: body.notes || ""
    });
    
    return NextResponse.json(saved);
  } catch (error) {
    console.error("Save inquiry API error:", error);
    return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
  }
}
