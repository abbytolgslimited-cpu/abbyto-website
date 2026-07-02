import fs from "fs";
import path from "path";

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: { time: string; airport: string; city: string };
  arrival: { time: string; airport: string; city: string };
  duration: string;
  stops: number;
  price: number;
  class: string;
  date: string;
}

// Minimal AviationStack API response shape
interface AVFlight {
  airline: { name: string; iata: string };
  flight: { iata: string; number: string };
  departure: { scheduled: string; iata: string; airport: string };
  arrival: { scheduled: string; iata: string; airport: string };
}

const cachePath = path.join(process.cwd(), "src/data/flight_cache.json");

function readCache(): Record<string, { timestamp: number; flights: Flight[] }> {
  try {
    if (fs.existsSync(cachePath)) {
      const data = fs.readFileSync(cachePath, "utf-8");
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Failed to read flight cache", e);
  }
  return {};
}

function writeCache(cache: Record<string, { timestamp: number; flights: Flight[] }>) {
  try {
    const dir = path.dirname(cachePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2), "utf-8");
  } catch (e) {
    console.error("Failed to write flight cache", e);
  }
}

// Standardised Airport List
export const AIRPORTS: Record<string, { city: string; country: string; name: string }> = {
  LOS: { city: "Lagos", country: "Nigeria", name: "Murtala Muhammed International Airport" },
  ABV: { city: "Abuja", country: "Nigeria", name: "Nnamdi Azikiwe International Airport" },
  LHR: { city: "London", country: "United Kingdom", name: "Heathrow Airport" },
  DXB: { city: "Dubai", country: "UAE", name: "Dubai International Airport" },
  JFK: { city: "New York", country: "United States", name: "John F. Kennedy International Airport" },
  CDG: { city: "Paris", country: "France", name: "Charles de Gaulle Airport" },
  JNB: { city: "Johannesburg", country: "South Africa", name: "O.R. Tambo International Airport" },
  SIN: { city: "Singapore", country: "Singapore", name: "Changi Airport" },
  IST: { city: "Istanbul", country: "Turkey", name: "Istanbul Airport" },
  ACC: { city: "Accra", country: "Ghana", name: "Kotoka International Airport" },
  FRA: { city: "Frankfurt", country: "Germany", name: "Frankfurt Airport" },
  CPT: { city: "Cape Town", country: "South Africa", name: "Cape Town International Airport" },
  NBO: { city: "Nairobi", country: "Kenya", name: "Jomo Kenyatta International Airport" }
};

// Resolve airport code or city name to standard airport code
export function resolveAirportCode(input: string): string {
  if (!input) return "LOS";
  const clean = input.trim().toUpperCase();
  if (AIRPORTS[clean]) return clean;
  
  // Search by city or country or name
  for (const [code, info] of Object.entries(AIRPORTS)) {
    if (
      info.city.toUpperCase() === clean ||
      info.name.toUpperCase().includes(clean) ||
      info.country.toUpperCase() === clean
    ) {
      return code;
    }
  }
  
  // Custom heuristics for common queries
  if (clean.includes("LAGOS")) return "LOS";
  if (clean.includes("ABUJA")) return "ABV";
  if (clean.includes("LONDON")) return "LHR";
  if (clean.includes("DUBAI")) return "DXB";
  if (clean.includes("NEW YORK") || clean.includes("NYC")) return "JFK";
  if (clean.includes("PARIS")) return "CDG";
  if (clean.includes("JOHANNESBURG") || clean.includes("JOBURG")) return "JNB";
  if (clean.includes("SINGAPORE")) return "SIN";
  if (clean.includes("ISTANBUL")) return "IST";
  if (clean.includes("ACCRA")) return "ACC";
  if (clean.includes("FRANKFURT")) return "FRA";
  if (clean.includes("CAPE TOWN")) return "CPT";
  if (clean.includes("NAIROBI")) return "NBO";
  
  // Fallback to input itself if it's 3 letters
  return clean.length === 3 ? clean : "LOS";
}

// Generate realistic dynamic mock flights
export function generateMockFlights(fromCode: string, toCode: string, date: string, flightClass = "Economy"): Flight[] {
  const fromInfo = AIRPORTS[fromCode] || { city: fromCode, name: `${fromCode} Airport` };
  const toInfo = AIRPORTS[toCode] || { city: toCode, name: `${toCode} Airport` };
  
  const airlines = [
    { name: "Emirates", code: "EK", routes: ["DXB", "LHR", "LOS", "SIN"] },
    { name: "British Airways", code: "BA", routes: ["LHR", "LOS", "ABV", "JFK"] },
    { name: "Qatar Airways", code: "QR", routes: ["DXB", "LOS", "LHR", "SIN"] },
    { name: "Air Peace", code: "P4", routes: ["LOS", "ABV", "ACC", "LHR"] },
    { name: "Ethiopian Airlines", code: "ET", routes: ["LOS", "ABV", "JNB", "NBO"] },
    { name: "Lufthansa", code: "LH", routes: ["FRA", "LOS", "ABV", "JFK"] },
    { name: "Turkish Airlines", code: "TK", routes: ["IST", "LOS", "ABV", "LHR"] },
  ];
  
  // Select 3-4 suitable airlines for the route
  const possibleAirlines = airlines.filter(a => 
    a.routes.includes(fromCode) || a.routes.includes(toCode) || Math.random() > 0.4
  ).slice(0, 4);
  
  // If none match, just pick a default
  if (possibleAirlines.length === 0) {
    possibleAirlines.push(airlines[0], airlines[1]);
  }
  
  return possibleAirlines.map((airline, idx) => {
    // Generate schedule details
    const flightNum = `${airline.code} ${Math.floor(100 + Math.random() * 900)}`;
    
    // Distribute departure hours nicely
    const departureHour = 6 + idx * 4;
    const isPM = departureHour >= 12;
    const hour12 = departureHour > 12 ? departureHour - 12 : departureHour === 0 ? 12 : departureHour;
    const departureTime = `${hour12.toString().padStart(2, "0")}:${Math.random() > 0.5 ? "00" : "30"} ${isPM ? "PM" : "AM"}`;
    
    // Estimate flight duration based on airport pairs
    let stops = 0;
    let durationHours = 5 + Math.floor(Math.random() * 5);
    
    // Adjust duration for domestic / regional
    if ((fromCode === "LOS" && toCode === "ABV") || (fromCode === "ABV" && toCode === "LOS")) {
      durationHours = 1;
      stops = 0;
    } else if (
      (fromCode === "LOS" && toCode === "ACC") || (fromCode === "ACC" && toCode === "LOS") ||
      (fromCode === "ABV" && toCode === "ACC") || (fromCode === "ACC" && toCode === "ABV")
    ) {
      durationHours = 1;
      stops = 0;
    } else {
      // Intercontinental flights
      if (Math.random() > 0.6) {
        stops = 1;
        durationHours += 3 + Math.floor(Math.random() * 4);
      }
    }
    
    const arrivalHourVal = (departureHour + durationHours) % 24;
    const arrivalIsPM = arrivalHourVal >= 12;
    const arrivalHour12 = arrivalHourVal > 12 ? arrivalHourVal - 12 : arrivalHourVal === 0 ? 12 : arrivalHourVal;
    const arrivalTime = `${arrivalHour12.toString().padStart(2, "0")}:${Math.random() > 0.5 ? "15" : "45"} ${arrivalIsPM ? "PM" : "AM"}`;
    
    // Price estimation based on stops, distance, and class
    let basePrice = 350 + Math.floor(Math.random() * 350);
    if ((fromCode === "LOS" && toCode === "ABV") || (fromCode === "ABV" && toCode === "LOS")) {
      basePrice = 80 + Math.floor(Math.random() * 40); // domestic flights are cheaper
    } else if ((fromCode === "LOS" && toCode === "ACC") || (fromCode === "ACC" && toCode === "LOS")) {
      basePrice = 150 + Math.floor(Math.random() * 60);
    }
    
    if (stops === 1) basePrice -= 50; // stops are cheaper
    
    if (flightClass === "Premium Economy") basePrice *= 1.4;
    if (flightClass === "Business") basePrice *= 2.6;
    if (flightClass === "First Class") basePrice *= 4.5;
    
    return {
      id: `FL-${airline.code}-${flightNum.replace(/\s+/g, "")}-${idx}`,
      airline: airline.name,
      flightNumber: flightNum,
      departure: {
        time: departureTime,
        airport: fromCode,
        city: fromInfo.city
      },
      arrival: {
        time: arrivalTime,
        airport: toCode,
        city: toInfo.city
      },
      duration: `${durationHours}h ${Math.random() > 0.5 ? "15m" : "45m"}`,
      stops,
      price: Math.floor(basePrice),
      class: flightClass,
      date
    };
  });
}

export async function searchFlights(from: string, to: string, date: string, flightClass = "Economy"): Promise<Flight[]> {
  const fromCode = resolveAirportCode(from);
  const toCode = resolveAirportCode(to);
  const cacheKey = `${fromCode}-${toCode}-${date}-${flightClass}`;
  
  // Try reading cache
  const cache = readCache();
  const cached = cache[cacheKey];
  const now = Date.now();
  
  // 1 hour cache duration
  if (cached && (now - cached.timestamp < 3600 * 1000)) {
    return cached.flights;
  }
  
  // Real API keys
  const aviationStackKey = process.env.AVIATIONSTACK_API_KEY;
  
  let flights: Flight[] = [];
  
  if (aviationStackKey) {
    try {
      // AviationStack API call (schedules search)
      const url = `http://api.aviationstack.com/v1/flights?access_key=${aviationStackKey}&dep_iata=${fromCode}&arr_iata=${toCode}`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      const json = await res.json();
      

      if (json.data && json.data.length > 0) {
        flights = json.data.slice(0, 6).map((f: AVFlight, idx: number) => {
          const departureDateObj = new Date(f.departure.scheduled);
          const arrivalDateObj = new Date(f.arrival.scheduled);
          
          const depTime = departureDateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
          const arrTime = arrivalDateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
          const diffMs = arrivalDateObj.getTime() - departureDateObj.getTime();
          const diffHrs = Math.max(1, Math.round(diffMs / (1000 * 60 * 60)));
          
          let price = 480 + Math.floor(Math.random() * 400);
          if (flightClass === "Premium Economy") price *= 1.4;
          if (flightClass === "Business") price *= 2.6;
          if (flightClass === "First Class") price *= 4.5;
          
          return {
            id: `AS-${f.flight.iata || f.flight.number || idx}-${idx}`,
            airline: f.airline.name || "Aviation Partner",
            flightNumber: f.flight.iata || `${f.airline.iata || "XX"}-${f.flight.number}`,
            departure: {
              time: depTime,
              airport: f.departure.iata,
              city: f.departure.airport || fromCode
            },
            arrival: {
              time: arrTime,
              airport: f.arrival.iata,
              city: f.arrival.airport || toCode
            },
            duration: `${diffHrs}h 00m`,
            stops: 0,
            price: Math.floor(price),
            class: flightClass,
            date
          };
        });
      }
    } catch (e) {
      console.error("AviationStack search failed", e);
    }
  }
  
  // Fallback to mock flight generation if no flights found or API key missing
  if (flights.length === 0) {
    flights = generateMockFlights(fromCode, toCode, date, flightClass);
  }
  
  // Write result to cache
  cache[cacheKey] = {
    timestamp: now,
    flights
  };
  writeCache(cache);
  
  return flights;
}
