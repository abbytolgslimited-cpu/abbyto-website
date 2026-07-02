"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Plane, Calendar, Users, Filter } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface FlightSearchProps {
  onSearch: (params: { from: string; to: string; date: string; passengers: number; flightClass: string }) => void;
  onFilterChange: (filters: { airline: string; stops: string; flightClass: string }) => void;
  isLoading?: boolean;
}

export default function FlightSearch({ onSearch, onFilterChange, isLoading }: FlightSearchProps) {
  const searchParams = useSearchParams();

  // Search States
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);

  // Filter States
  const [showFilters, setShowFilters] = useState(false);
  const [airline, setAirline] = useState("All");
  const [stops, setStops] = useState("All");
  const [flightClass, setFlightClass] = useState("Economy");

  // Load initial search state from URL query parameters if present
  useEffect(() => {
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");
    const dateParam = searchParams.get("date");
    const passParam = searchParams.get("passengers");
    const classParam = searchParams.get("class");

    if (fromParam) setFrom(fromParam);
    if (toParam) setTo(toParam);
    if (dateParam) setDate(dateParam);
    if (passParam) setPassengers(parseInt(passParam, 10) || 1);
    if (classParam) setFlightClass(classParam);
  }, [searchParams]);

  // Handle Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      from,
      to,
      date,
      passengers,
      flightClass
    });
  };

  // Trigger filter changes
  useEffect(() => {
    onFilterChange({
      airline,
      stops,
      flightClass
    });
  }, [airline, stops, flightClass, onFilterChange]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-4 mb-4">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">From</label>
            <Input 
              placeholder="Origin City/Airport" 
              icon={<Plane className="h-4 w-4" />} 
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">To</label>
            <Input 
              placeholder="Destination City/Airport" 
              icon={<Plane className="h-4 w-4 transform rotate-90" />} 
              value={to}
              onChange={(e) => setTo(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Depart</label>
            <Input 
              type="date" 
              icon={<Calendar className="h-4 w-4" />} 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Passengers</label>
            <Input 
              type="number" 
              min="1" 
              value={passengers.toString()}
              onChange={(e) => setPassengers(Math.max(1, parseInt(e.target.value, 10) || 1))}
              icon={<Users className="h-4 w-4" />} 
              required
            />
          </div>
        </div>
        <div className="flex items-end gap-2">
          <Button type="submit" variant="primary" className="w-full lg:w-auto h-12" disabled={isLoading}>
            {isLoading ? "Searching..." : "Search Flights"}
          </Button>
          <Button 
            type="button"
            variant="outline" 
            size="icon" 
            className={`h-12 w-12 hidden lg:flex items-center justify-center ${showFilters ? "bg-gray-100 border-primary" : ""}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </form>
      
      {/* Filters Bar */}
      <div className={`flex-wrap gap-4 pt-4 border-t border-gray-100 ${showFilters ? "flex" : "flex lg:hidden"}`}>
        <div>
          <label className="block text-xs text-gray-400 mb-1">Airlines</label>
          <select 
            value={airline}
            onChange={(e) => setAirline(e.target.value)}
            className="text-sm border-gray-200 rounded-md focus:ring-primary focus:border-primary px-3 py-1.5 bg-white border"
          >
            <option value="All">Any Airlines</option>
            <option value="Emirates">Emirates</option>
            <option value="British Airways">British Airways</option>
            <option value="Qatar Airways">Qatar Airways</option>
            <option value="Air Peace">Air Peace</option>
            <option value="Ethiopian Airlines">Ethiopian Airlines</option>
            <option value="Lufthansa">Lufthansa</option>
            <option value="Turkish Airlines">Turkish Airlines</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">Stops</label>
          <select 
            value={stops}
            onChange={(e) => setStops(e.target.value)}
            className="text-sm border-gray-200 rounded-md focus:ring-primary focus:border-primary px-3 py-1.5 bg-white border"
          >
            <option value="All">Any Stops</option>
            <option value="0">Non-stop only</option>
            <option value="1">1 Stop or fewer</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">Class</label>
          <select 
            value={flightClass}
            onChange={(e) => setFlightClass(e.target.value)}
            className="text-sm border-gray-200 rounded-md focus:ring-primary focus:border-primary px-3 py-1.5 bg-white border"
          >
            <option value="Economy">Economy</option>
            <option value="Premium Economy">Premium Economy</option>
            <option value="Business">Business</option>
            <option value="First Class">First Class</option>
          </select>
        </div>
      </div>
    </div>
  );
}
