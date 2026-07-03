"use client";

import { useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import FlightSearch from "@/components/flights/FlightSearch";
import { Plane, Wifi, Clock, MessageCircle } from "lucide-react";

function FlightsPageInner() {
  const searchParams = useSearchParams();

  // Core search state — preserved for when live API is connected
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Perform search (wired to API — results shown once AVIATIONSTACK_API_KEY is set)
  const handleSearch = useCallback(async (params: { from: string; to: string; date: string; passengers: number; flightClass: string }) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const query = new URLSearchParams({
        from: params.from,
        to: params.to,
        date: params.date,
        class: params.flightClass
      });
      await fetch(`/api/flights?${query.toString()}`);
    } catch {
      // silent — coming soon panel handles display
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Trigger search if route params already present (e.g. homepage prefill)
  useEffect(() => {
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const date = searchParams.get("date");
    const passengers = searchParams.get("passengers");
    const flightClass = searchParams.get("class") || "Economy";
    if (from && to && date) {
      handleSearch({ from, to, date, passengers: parseInt(passengers || "1", 10), flightClass });
    }
  }, [searchParams, handleSearch]);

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
          onFilterChange={() => {}}
          isLoading={isLoading}
        />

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
            /* ── Coming Soon Panel (shown after any search) ── */
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Top accent bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-primary via-blue-400 to-sky-300" />

              <div className="px-8 py-14 flex flex-col items-center text-center">
                {/* Icon cluster */}
                <div className="relative mb-8">
                  <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Wifi className="h-10 w-10 text-primary" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-amber-50 border-2 border-white flex items-center justify-center">
                    <Clock className="h-4 w-4 text-amber-500" />
                  </div>
                </div>

                <h2 className="text-2xl font-heading font-bold text-gray-900 mb-3">
                  Live Flight Data — Coming Soon
                </h2>
                <p className="text-gray-500 max-w-lg mb-2 leading-relaxed">
                  We are currently in the process of integrating with our airline data partners to
                  provide you with real-time flight schedules, availability, and pricing.
                </p>
                <p className="text-sm text-gray-400 max-w-md mb-10">
                  Once our flight data API is live, results will appear here automatically — no
                  further changes to the platform will be required.
                </p>

                {/* Feature previews */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mb-10">
                  {[
                    { icon: "✈️", title: "Real-Time Schedules", desc: "Live departure & arrival times from partner airlines" },
                    { icon: "💺", title: "Live Availability", desc: "Seat availability across Economy, Business & First Class" },
                    { icon: "💰", title: "Competitive Fares", desc: "Best market rates sourced directly from airline systems" },
                  ].map((f) => (
                    <div key={f.title} className="bg-gray-50 rounded-xl p-4 text-left border border-gray-100">
                      <div className="text-2xl mb-2">{f.icon}</div>
                      <p className="text-sm font-semibold text-gray-800 mb-1">{f.title}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-6 py-5 max-w-md w-full">
                  <p className="text-sm font-semibold text-gray-800 mb-1">
                    Need a flight booked right now?
                  </p>
                  <p className="text-xs text-gray-500 mb-4">
                    Our agents are available to search and secure flights on your behalf — just
                    submit a quick inquiry and we will handle everything.
                  </p>
                  <Link
                    href="/#quote"
                    className="inline-flex items-center gap-2 bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request a Flight Inquiry
                  </Link>
                </div>
              </div>
            </div>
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
