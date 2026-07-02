import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PopularRoutes() {
  const routes = [
    {
      id: "lon-lhr",
      city: "London, UK",
      airport: "LHR Heathrow",
      price: "$542",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop",
      tag: "Trending"
    },
    {
      id: "dxb",
      city: "Dubai, UAE",
      airport: "DXB International",
      price: "$720",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
      tag: "Direct"
    },
    {
      id: "nyc-jfk",
      city: "New York, USA",
      airport: "JFK International",
      price: "$890",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "syd",
      city: "Sydney, AUS",
      airport: "Kingsford Smith",
      price: "$1,250",
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <SectionHeading 
            title="Popular Routes" 
            subtitle="Discover our most booked global destinations with exclusive rates."
            className="mb-0"
          />
          <Link href="/destinations" className="hidden md:flex items-center gap-2 text-primary font-medium hover:text-blue-800 transition-colors">
            View All Destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {routes.map((route) => (
            <Link key={route.id} href={`/flights?to=${route.id}`} className="group">
              <Card className="overflow-hidden border-none shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                <div className="relative h-48 w-full overflow-hidden bg-gray-200">
                  <Image 
                    src={route.image} 
                    alt={route.city} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  {route.tag && (
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary shadow-sm">
                      {route.tag}
                    </div>
                  )}
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-semibold text-gray-900 text-lg mb-1">{route.city}</h3>
                    <p className="text-gray-500 text-sm mb-4">{route.airport}</p>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-gray-500 text-sm">Starting from</span>
                    <span className="font-bold text-accent">{route.price}*</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/destinations" className="inline-flex items-center gap-2 text-primary font-medium hover:text-blue-800 transition-colors">
            View All Destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
