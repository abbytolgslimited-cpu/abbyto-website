import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/Button";
import DestinationsGrid from "@/components/destinations/DestinationsGrid";

export const metadata: Metadata = {
  title: "Destinations | ABBYTO Logistic & Global Services",
  description: "Explore our top global flight destinations. Business and leisure travel to over 200 cities worldwide with exclusive rates from ABBYTO.",
};

interface Destination {
  id: string;
  city: string;
  country: string;
  region: string;
  iata: string;
  description: string;
  price: string;
  airlines: string[];
  image: string;
  popular: boolean;
}

const destinations: Destination[] = [
  {
    id: "lhr",
    city: "London",
    country: "United Kingdom",
    region: "Europe",
    iata: "LHR",
    description: "The global financial hub. Heathrow is one of the world's busiest airports with connections to every continent.",
    price: "$542",
    airlines: ["British Airways", "Virgin Atlantic", "Emirates"],
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop",
    popular: true,
  },
  {
    id: "dxb",
    city: "Dubai",
    country: "UAE",
    region: "Middle East",
    iata: "DXB",
    description: "The city of gold. A major transit hub and luxury destination connecting the world through Emirates.",
    price: "$490",
    airlines: ["Emirates", "Etihad", "flydubai"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
    popular: true,
  },
  {
    id: "jfk",
    city: "New York",
    country: "United States",
    region: "North America",
    iata: "JFK",
    description: "The city that never sleeps. JFK serves as the main gateway to the Americas from West Africa.",
    price: "$890",
    airlines: ["Delta", "United", "American Airlines"],
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop",
    popular: true,
  },
  {
    id: "cdg",
    city: "Paris",
    country: "France",
    region: "Europe",
    iata: "CDG",
    description: "The city of light. Experience European elegance via Charles de Gaulle, one of Europe's premier hubs.",
    price: "$610",
    airlines: ["Air France", "Lufthansa", "Turkish Airlines"],
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "jnb",
    city: "Johannesburg",
    country: "South Africa",
    region: "Africa",
    iata: "JNB",
    description: "Africa's economic powerhouse. O.R. Tambo International is the busiest airport on the continent.",
    price: "$280",
    airlines: ["South African Airways", "Ethiopian", "Kenya Airways"],
    image: "https://images.unsplash.com/photo-1577083300627-8d64e57c7a45?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "syd",
    city: "Sydney",
    country: "Australia",
    region: "Asia Pacific",
    iata: "SYD",
    description: "The jewel of the southern hemisphere. Sydney's iconic harbor city welcomes travelers via Kingsford Smith airport.",
    price: "$1,250",
    airlines: ["Qantas", "Emirates", "Singapore Airlines"],
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "sin",
    city: "Singapore",
    country: "Singapore",
    region: "Asia Pacific",
    iata: "SIN",
    description: "The world's best airport city. Changi Airport is the gateway to Southeast Asia and ranked #1 globally.",
    price: "$980",
    airlines: ["Singapore Airlines", "Silk Air", "Emirates"],
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "ist",
    city: "Istanbul",
    country: "Turkey",
    region: "Europe",
    iata: "IST",
    description: "The bridge between two continents. Istanbul's new airport is one of the world's most modern aviation hubs.",
    price: "$430",
    airlines: ["Turkish Airlines", "Pegasus", "Air France"],
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "acc",
    city: "Accra",
    country: "Ghana",
    region: "Africa",
    iata: "ACC",
    description: "West Africa's rising star. Kotoka International Airport connects Nigeria's neighbors to the world.",
    price: "$120",
    airlines: ["Ethiopian", "Kenya Airways", "Africa World Airlines"],
    image: "https://images.unsplash.com/photo-1568052230569-3b5e1285e6cc?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "fra",
    city: "Frankfurt",
    country: "Germany",
    region: "Europe",
    iata: "FRA",
    description: "Europe's central hub. Lufthansa's home base with connections to every corner of the globe.",
    price: "$590",
    airlines: ["Lufthansa", "Condor", "Ryanair"],
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "cpt",
    city: "Cape Town",
    country: "South Africa",
    region: "Africa",
    iata: "CPT",
    description: "Where the mountains meet the sea. One of Africa's most beautiful cities and a premier leisure destination.",
    price: "$310",
    airlines: ["South African Airways", "Cemair", "Ethiopian"],
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
  {
    id: "nbo",
    city: "Nairobi",
    country: "Kenya",
    region: "Africa",
    iata: "NBO",
    description: "East Africa's aviation hub. JKIA connects Nigeria to the safari capitals and onward to Asia.",
    price: "$190",
    airlines: ["Kenya Airways", "Ethiopian Airlines", "RwandAir"],
    image: "https://images.unsplash.com/photo-1611348586804-61bf6c080437?q=80&w=800&auto=format&fit=crop",
    popular: false,
  },
];

export default function DestinationsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-[#002537] py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?q=80&w=2070&auto=format&fit=crop"
            alt="World map"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 text-secondary mb-4">
            <Globe className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-widest">200+ Global Destinations</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Where Do You Want to Go?
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore our curated selection of top destinations. We negotiate the best rates across major airlines to get you there.
          </p>
        </div>
      </section>

      <DestinationsGrid destinations={destinations} />


      {/* CTA Banner */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">
            Can&apos;t Find Your Destination?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            We cover 200+ cities worldwide. Contact our agents and we&apos;ll find the best route and fare for you.
          </p>
          <Link
            href="https://wa.me/2348037275490?text=Hello+ABBYTO,+I+need+help+finding+a+flight+to+a+destination+not+listed+on+your+website."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" size="lg" className="shadow-lg">
              Chat With an Agent
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
