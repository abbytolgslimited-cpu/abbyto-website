import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Plane, Clock, Briefcase } from "lucide-react";

export interface FlightData {
  id: string;
  airline: string;
  flightNumber: string;
  departure: { time: string; airport: string; city: string };
  arrival: { time: string; airport: string; city: string };
  duration: string;
  stops: number;
  price: number;
  class: string;
  date?: string;
}

export function FlightCard({ 
  flight, 
  onSelect 
}: { 
  flight: FlightData; 
  onSelect?: (flight: FlightData) => void;
}) {
  return (
    <Card className="p-6 mb-4 flex flex-col md:flex-row gap-6 items-center justify-between hover:border-primary transition-colors">
      <div className="flex-1 w-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-semibold uppercase tracking-wider">
            {flight.airline}
          </div>
          <span className="text-sm text-gray-500 font-medium">{flight.flightNumber}</span>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          {/* Departure */}
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold font-heading">{flight.departure.time}</div>
            <div className="text-sm font-medium text-gray-900">{flight.departure.city}</div>
            <div className="text-xs text-gray-500">{flight.departure.airport}</div>
          </div>
          
          {/* Duration & Stops */}
          <div className="flex-1 flex flex-col items-center">
            <div className="text-xs text-gray-500 font-medium mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {flight.duration}
            </div>
            <div className="w-full flex items-center">
              <div className="h-px bg-gray-300 flex-1"></div>
              <Plane className="w-4 h-4 text-primary mx-2" />
              <div className="h-px bg-gray-300 flex-1"></div>
            </div>
            <div className="text-xs text-gray-500 font-medium mt-1">
              {flight.stops === 0 ? "Non-stop" : `${flight.stops} Stop${flight.stops > 1 ? 's' : ''}`}
            </div>
          </div>
          
          {/* Arrival */}
          <div className="text-center md:text-right">
            <div className="text-2xl font-bold font-heading">{flight.arrival.time}</div>
            <div className="text-sm font-medium text-gray-900">{flight.arrival.city}</div>
            <div className="text-xs text-gray-500">{flight.arrival.airport}</div>
          </div>
        </div>
      </div>
      
      <div className="w-full md:w-auto flex flex-col md:items-end justify-between border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
        <div className="flex items-center gap-2 mb-4 md:mb-0 text-sm text-gray-600 justify-center md:justify-end">
          <Briefcase className="w-4 h-4" /> {flight.class}
        </div>
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between">
          <div className="text-3xl font-bold text-gray-900 mb-0 md:mb-3 font-heading">
            ${flight.price}
          </div>
          <Button 
            variant="primary"
            onClick={() => onSelect && onSelect(flight)}
          >
            Select Flight
          </Button>
        </div>
      </div>
    </Card>
  );
}
