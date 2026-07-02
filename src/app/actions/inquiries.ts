"use server";

import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src/data/inquiries.json");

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

// Ensure the file exists and is populated with seed data
function ensureDataFile() {
  const dirPath = path.dirname(filePath);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  if (!fs.existsSync(filePath)) {
    const seedData: Inquiry[] = [
      {
        id: "L-1029",
        fullName: "David Chen",
        email: "david@example.com",
        phone: "+234 801 234 5678",
        tripType: "Round Trip",
        from: "LOS",
        to: "LHR",
        departureDate: "2026-07-15",
        returnDate: "2026-07-30",
        passengers: 2,
        flightClass: "Business",
        status: "pending",
        createdAt: "2026-06-03T10:00:00Z",
        notes: "Prefers window seat",
        specialRequests: "Prefers window seat",
        selectedFlightData: null
      },
      {
        id: "L-1028",
        fullName: "Sarah Williams",
        email: "sarah@corp.com",
        phone: "+234 802 345 6789",
        tripType: "One Way",
        from: "LOS",
        to: "CDG",
        departureDate: "2026-07-20",
        passengers: 1,
        flightClass: "Economy",
        status: "in-transit",
        createdAt: "2026-06-02T15:30:00Z",
        notes: "",
        specialRequests: "",
        selectedFlightData: null
      },
      {
        id: "L-1027",
        fullName: "Michael Ojo",
        email: "m.ojo@gmail.com",
        phone: "+234 803 456 7890",
        tripType: "Round Trip",
        from: "ABV",
        to: "DXB",
        departureDate: "2026-07-10",
        passengers: 3,
        flightClass: "Economy",
        status: "confirmed",
        createdAt: "2026-06-01T09:15:00Z",
        notes: "Extra baggage needed",
        specialRequests: "Extra baggage needed",
        selectedFlightData: null
      },
      {
        id: "L-1026",
        fullName: "Amaka Nwosu",
        email: "amaka@biz.com",
        phone: "+234 804 567 8901",
        tripType: "One Way",
        from: "LOS",
        to: "JFK",
        departureDate: "2026-08-01",
        passengers: 1,
        flightClass: "First Class",
        status: "pending",
        createdAt: "2026-05-31T18:45:00Z",
        notes: "Corporate account",
        specialRequests: "Corporate account",
        selectedFlightData: null
      },
      {
        id: "L-1025",
        fullName: "John Peters",
        email: "john.p@example.com",
        phone: "+234 805 678 9012",
        tripType: "Round Trip",
        from: "LOS",
        to: "SIN",
        departureDate: "2026-09-05",
        passengers: 2,
        flightClass: "Premium Economy",
        status: "confirmed",
        createdAt: "2026-05-30T11:20:00Z",
        notes: "",
        specialRequests: "",
        selectedFlightData: null
      },
      {
        id: "L-1024",
        fullName: "Fatima Bello",
        email: "fatima.b@gov.ng",
        phone: "+234 806 789 0123",
        tripType: "Round Trip",
        from: "ABV",
        to: "CDG",
        departureDate: "2026-07-25",
        passengers: 4,
        flightClass: "Economy",
        status: "delayed",
        createdAt: "2026-05-29T14:10:00Z",
        notes: "Government delegation",
        specialRequests: "Government delegation",
        selectedFlightData: null
      },
    ];
    fs.writeFileSync(filePath, JSON.stringify(seedData, null, 2), "utf-8");
  }
}

export async function getInquiries(): Promise<Inquiry[]> {
  ensureDataFile();
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read inquiries file", error);
    return [];
  }
}

export async function saveInquiry(inquiry: Omit<Inquiry, "id" | "createdAt" | "status">): Promise<Inquiry> {
  ensureDataFile();
  const inquiries = await getInquiries();
  
  // Find the highest numeric ID to increment
  let maxId = 1000;
  inquiries.forEach((item) => {
    const num = parseInt(item.id.replace("L-", ""), 10);
    if (!isNaN(num) && num > maxId) {
      maxId = num;
    }
  });
  
  const newId = `L-${maxId + 1}`;
  
  const newInquiry: Inquiry = {
    ...inquiry,
    id: newId,
    status: "pending",
    createdAt: new Date().toISOString()
  };
  
  inquiries.unshift(newInquiry); // Place new inquiries at the top
  fs.writeFileSync(filePath, JSON.stringify(inquiries, null, 2), "utf-8");
  return newInquiry;
}

export async function updateInquiryStatus(id: string, status: Inquiry["status"]): Promise<boolean> {
  ensureDataFile();
  const inquiries = await getInquiries();
  const index = inquiries.findIndex((i) => i.id === id);
  if (index !== -1) {
    inquiries[index].status = status;
    fs.writeFileSync(filePath, JSON.stringify(inquiries, null, 2), "utf-8");
    return true;
  }
  return false;
}

export async function updateInquiryNotes(id: string, notes: string): Promise<boolean> {
  ensureDataFile();
  const inquiries = await getInquiries();
  const index = inquiries.findIndex((i) => i.id === id);
  if (index !== -1) {
    inquiries[index].notes = notes;
    fs.writeFileSync(filePath, JSON.stringify(inquiries, null, 2), "utf-8");
    return true;
  }
  return false;
}

export async function verifyAgentPassword(password: string): Promise<boolean> {
  const correctPassword = process.env.AGENT_PASSWORD || "abbyto2024";
  return password === correctPassword;
}
