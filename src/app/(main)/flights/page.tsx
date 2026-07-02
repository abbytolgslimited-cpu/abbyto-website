"use client";

import { useState, useCallback, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FlightSearch from "@/components/flights/FlightSearch";
import { FlightCard, FlightData } from "@/components/flights/FlightCard";
import { Info, Plane } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function FlightsPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search Results States
  const [flights, setFlights] = useState<FlightData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Sorting State
  const [sortBy, setSortBy] = useState("Recommended");

  // Filtering States (received from FlightSearch)
  const [filters, setFilters] = useState({
    airline: "All",
    stops: "All",
    flightClass: "Economy"
  });

  // Perform search
  const handleSearch = useCallback(async (params: { from: string; to: string; date: string; passengers: number; flightClass: string }) => {
    setIsLoading(true);
    setError("");
    setHasSearched(true);
    
    try {
      const query = new URLSearchParams({
        from: params.from,
        to: params.to,
        date: params.date,
        class: params.flightClass
      });
      
      const res = await fetch(`/api/flights?${query.toString()}`);
      if (!res.ok) {
        throw new Error("Failed to fetch flight results. Please try again.");
      }
      
      const data = await res.json();
      setFlights(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update filters state
  const handleFilterChange = useCallback((newFilters: { airline: string; stops: string; flightClass: string }) => {
    setFilters(newFilters);
  }, []);

  // Trigger search if params are already in URL (e.g. from homepage query/prefill)
  useEffect(() => {
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const date = searchParams.get("date");
    const passengers = searchParams.get("passengers");
    const flightClass = searchParams.get("class") || "Economy";

    if (from && to && date) {
      handleSearch({
        from,
        to,
        date,
        passengers: parseInt(passengers || "1", 10),
        flightClass
      });
    }
  }, [searchParams, handleSearch]);

  // Apply sorting and filtering
  const filteredFlights = flights
    .filter((flight) => {
      const matchAirline = filters.airline === "All" || flight.airline === filters.airline;
      const matchStops = filters.stops === "All" || flight.stops.toString() === filters.stops;
      const matchClass = flight.class === filters.flightClass;
      return matchAirline && matchStops && matchClass;
    })
    .sort((a, b) => {
      if (sortBy === "Price (Lowest)") {
        return a.price - b.price;
      }
      if (sortBy === "Duration (Shortest)") {
        const getMins = (dur: string) => {
          const hours = parseInt(dur.split("h")[0]) || 0;
          const mins = parseInt(dur.split("h")[1]?.replace("m", "")) || 0;
          return hours * 60 + mins;
        };
        return getMins(a.duration) - getMins(b.duration);
      }
      // Recommended: default order (or stops first)
      return a.stops - b.stops;
    });

  // Handle Select Flight redirect flow
  const handleSelectFlight = (flight: FlightData) => {
    // Generate prefilled parameters for home page inquiry form
    const query = new URLSearchParams({
      from: flight.departure.airport,
      to: flight.arrival.airport,
      date: flight.date || searchParams.get("date") || "",
      class: flight.class,
      flightNumber: flight.flightNumber,
      airline: flight.airline,
      price: flight.price.toString(),
      depTime: flight.departure.time,
      arrTime: flight.arrival.time,
      duration: flight.duration
    });

    router.push(`/?${query.toString()}#quote`);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
            <Plane className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-heading font-bold text-gray-900">Find Your Flight</h1>
            <p className="text-sm text-gray-500">Search schedules across partner airlines.</p>
          </div>
        </div>
        
        <FlightSearch 
          onSearch={handleSearch} 
          onFilterChange={handleFilterChange} 
          isLoading={isLoading} 
        />
        
        {error && (
          <div className="bg-red-50 border border-red-100 text-accent rounded-lg p-4 mb-6">
            {error}
          </div>
        )}

        <div className="mt-8">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 animate-pulse flex flex-col md:flex-row justify-between gap-6 items-center">
                  <div className="flex-1 w-full space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="flex justify-between items-center gap-4">
                      <div className="h-8 bg-gray-200 rounded w-1/5"></div>
                      <div className="h-2 bg-gray-200 rounded flex-1"></div>
                      <div className="h-8 bg-gray-200 rounded w-1/5"></div>
                    </div>
                  </div>
                  <div className="w-full md:w-32 h-12 bg-gray-200 rounded-md"></div>
                </div>
              ))}
            </div>
          ) : hasSearched ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-heading font-semibold text-gray-800">
                  {filteredFlights.length} {filteredFlights.length === 1 ? "flight" : "flights"} found
                </h2>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border-gray-200 rounded-md focus:ring-primary focus:border-primary px-3 py-1.5 bg-white border"
                >
                  <option>Recommended</option>
                  <option>Price (Lowest)</option>
                  <option>Duration (Shortest)</option>
                </select>
              </div>

              {filteredFlights.length === 0 ? (
                <div className="bg-white rounded-xl p-12 text-center border border-gray-100 shadow-sm">
                  <p className="text-gray-500 font-medium mb-2">No flights found matching the criteria.</p>
                  <p className="text-sm text-gray-400">Try adjusting your Stops or Airline filters above.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {filteredFlights.map((flight) => (
                      <motion.div
                        key={flight.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <FlightCard flight={flight} onSelect={handleSelectFlight} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
              
              {/* Disclaimer */}
              <div className="mt-8 flex gap-3 p-4 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 text-xs leading-relaxed">
                <Info className="h-4 w-4 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-semibold mb-0.5">Disclaimer & Flight schedules info</p>
                  <p className="text-blue-700">
                    Schedules and prices displayed are estimates and subject to change. As a booking agent, we confirm live availability and final fares directly with airlines when we secure your reservation. Contact an agent for immediate booking support.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl p-12 text-center border border-gray-100 shadow-sm">
              <p className="text-gray-500 font-medium mb-1">Enter your route parameters above and search</p>
              <p className="text-sm text-gray-400">We search partner airlines to find the best logistics for your journey.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FlightsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading flights…</p>
      </div>
    }>
      <FlightsPageInner />
    </Suspense>
  );
}
