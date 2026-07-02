"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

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

const regions = ["All", "Europe", "Middle East", "North America", "Africa", "Asia Pacific"];

function DestinationCard({ dest }: { dest: Destination }) {
  const whatsappMsg = encodeURIComponent(
    `Hello ABBYTO, I'm interested in a flight to ${dest.city}, ${dest.country} (${dest.iata}). Please help me with pricing and availability.`
  );

  return (
    <Card className="overflow-hidden flex flex-col h-full group border-0 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <Image
          src={dest.image}
          alt={`${dest.city}, ${dest.country}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 flex gap-2 items-center">
          <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-bold px-2 py-1 rounded-md">
            {dest.iata}
          </span>
          {dest.popular && (
            <span className="bg-accent text-white text-xs font-semibold px-2 py-1 rounded-md">
              Popular
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <h3 className="text-lg font-heading font-bold text-gray-900">{dest.city}</h3>
          <div className="flex items-center gap-1 text-gray-500 text-sm mt-0.5">
            <MapPin className="h-3.5 w-3.5" />
            {dest.country} &bull; {dest.region}
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{dest.description}</p>

        <div className="mb-4">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">Airlines</p>
          <div className="flex flex-wrap gap-1.5">
            {dest.airlines.map((a) => (
              <span key={a} className="bg-blue-50 text-primary text-xs px-2 py-0.5 rounded-full font-medium">
                {a}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-xs text-gray-400">Est. from</span>
            <span className="text-xl font-bold font-heading text-accent ml-1">{dest.price}</span>
          </div>
          <Link
            href={`https://wa.me/2348037275490?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" size="sm" className="gap-1">
              Inquire <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}

export default function DestinationsGrid({ destinations }: { destinations: Destination[] }) {
  const [activeRegion, setActiveRegion] = useState("All");

  const filteredDestinations = activeRegion === "All"
    ? destinations
    : destinations.filter((dest) => dest.region === activeRegion);

  return (
    <>
      {/* Filter Bar */}
      <section className="sticky top-20 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all ${
                  region === activeRegion
                    ? "bg-primary text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Our Top Destinations</h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto">
              Click &apos;Inquire&apos; on any destination to connect instantly with an ABBYTO agent on WhatsApp.
            </p>
          </div>

          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredDestinations.map((dest) => (
                <motion.div
                  key={dest.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <DestinationCard dest={dest} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
