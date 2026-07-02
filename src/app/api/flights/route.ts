import { NextResponse } from "next/server";
import { searchFlights } from "@/lib/flightService";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";
  const flightClass = searchParams.get("class") || "Economy";
  
  if (!from || !to) {
    return NextResponse.json({ error: "Missing from or to parameters" }, { status: 400 });
  }
  
  try {
    const flights = await searchFlights(from, to, date, flightClass);
    return NextResponse.json(flights);
  } catch (error) {
    console.error("Flight search API error:", error);
    return NextResponse.json({ error: "Failed to search flights" }, { status: 500 });
  }
}
