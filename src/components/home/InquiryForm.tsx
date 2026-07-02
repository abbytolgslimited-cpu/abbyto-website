"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaneTakeoff, PlaneLanding, Calendar, Users, CheckCircle2, MessageCircle } from "lucide-react";
import clsx from "clsx";

interface SelectedFlight {
  flightNumber: string;
  airline: string;
  price: number;
  departureTime: string;
  arrivalTime: string;
  duration: string;
}

function InquiryFormInner() {
  const searchParams = useSearchParams();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [waLink, setWaLink] = useState("");

  const [formData, setFormData] = useState({
    // Step 1
    tripType: "Round Trip",
    from: "",
    to: "",
    departureDate: "",
    returnDate: "",
    passengers: "1",
    // Step 2
    flightClass: "Economy",
    specialRequests: "",
    // Step 3
    fullName: "",
    email: "",
    phone: "",
    // Selected Flight Data
    selectedFlightData: null as SelectedFlight | null
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  // Check URL query parameters for pre-filling
  useEffect(() => {
    const fromVal = searchParams.get("from") || "";
    const toVal = searchParams.get("to") || "";
    const dateVal = searchParams.get("date") || "";
    const classVal = searchParams.get("class") || "";
    
    const flightNumber = searchParams.get("flightNumber");
    const airline = searchParams.get("airline");
    const price = searchParams.get("price");
    const depTime = searchParams.get("depTime") || "";
    const arrTime = searchParams.get("arrTime") || "";
    const duration = searchParams.get("duration") || "";

    if (fromVal || toVal || dateVal || classVal) {
      const selectedFlight = flightNumber ? {
        flightNumber,
        airline: airline || "Unknown Airline",
        price: parseInt(price || "0", 10),
        departureTime: depTime,
        arrivalTime: arrTime,
        duration: duration
      } : null;

      setFormData(prev => ({
        ...prev,
        from: fromVal || prev.from,
        to: toVal || prev.to,
        departureDate: dateVal || prev.departureDate,
        flightClass: classVal || prev.flightClass,
        selectedFlightData: selectedFlight,
        specialRequests: selectedFlight 
          ? `Inquiry for selected flight: ${selectedFlight.airline} ${selectedFlight.flightNumber} from ${fromVal} to ${toVal} - Price: $${selectedFlight.price}.`
          : prev.specialRequests
      }));

      // Since search filters are prefilled, jump directly to step 3 to complete contact details!
      if (fromVal && toVal && dateVal) {
        setStep(3);
      }
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Submit lead to database-less local API
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          tripType: formData.tripType,
          from: formData.from,
          to: formData.to,
          departureDate: formData.departureDate,
          returnDate: formData.tripType === "One Way" ? "" : formData.returnDate,
          passengers: parseInt(formData.passengers, 10) || 1,
          flightClass: formData.flightClass,
          specialRequests: formData.specialRequests,
          selectedFlightData: formData.selectedFlightData
        })
      });

      if (!res.ok) {
        throw new Error("Failed to save your inquiry locally.");
      }

      // 2. Format WhatsApp Message
      let text = "";
      if (formData.selectedFlightData) {
        const flight = formData.selectedFlightData;
        text = `*New Flight Inquiry (Selected Flight)*\n\n` +
               `*Name:* ${formData.fullName}\n` +
               `*Phone:* ${formData.phone}\n` +
               `*Email:* ${formData.email}\n\n` +
               `*Flight Details:*\n` +
               `- *Flight:* ${flight.airline} ${flight.flightNumber}\n` +
               `- *Route:* ${formData.from} ➔ ${formData.to}\n` +
               `- *Class:* ${formData.flightClass}\n` +
               `- *Date:* ${formData.departureDate}\n` +
               `- *Duration:* ${flight.duration}\n` +
               `- *Est. Price:* $${flight.price}\n\n` +
               `*Special Requests:*\n${formData.specialRequests || "None"}`;
      } else {
        text = `*New Flight Inquiry (General)*\n\n` +
               `*Name:* ${formData.fullName}\n` +
               `*Phone:* ${formData.phone}\n` +
               `*Email:* ${formData.email}\n\n` +
               `*Travel Details:*\n` +
               `- *Trip Type:* ${formData.tripType}\n` +
               `- *Route:* ${formData.from} ➔ ${formData.to}\n` +
               `- *Dates:* ${formData.departureDate} ${formData.tripType === "Round Trip" ? `to ${formData.returnDate}` : ""}\n` +
               `- *Passengers:* ${formData.passengers}\n` +
               `- *Class:* ${formData.flightClass}\n\n` +
               `*Special Requests:*\n${formData.specialRequests || "None"}`;
      }

      const encodedText = encodeURIComponent(text);
      const url = `https://wa.me/2348037275490?text=${encodedText}`;
      setWaLink(url);
      setIsSuccess(true);
      
      // Open WhatsApp automatically
      window.open(url, "_blank");

    } catch (err) {
      console.error(err);
      alert("There was an issue saving your request, but you can still contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="quote" className="py-20 bg-gray-50 relative">
        <div className="absolute top-0 inset-x-0 h-64 bg-[#002537] z-0 hidden md:block"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Card className="p-8 md:p-12 shadow-xl border-0 text-center">
            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Inquiry Received Successfully!</h2>
            <p className="text-gray-600 max-w-xl mx-auto mb-8 text-base">
              Your inquiry has been stored. We pre-filled a WhatsApp message with your flight details. If WhatsApp didn&apos;t open automatically, please click the button below to connect with an agent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" className="bg-[#25D366] hover:bg-[#1DA851] text-white border-0 gap-2 w-full sm:w-auto h-12 px-8">
                  <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
                </Button>
              </a>
              <Button 
                variant="outline" 
                onClick={() => {
                  setIsSuccess(false);
                  setStep(1);
                  setFormData({
                    tripType: "Round Trip",
                    from: "",
                    to: "",
                    departureDate: "",
                    returnDate: "",
                    passengers: "1",
                    flightClass: "Economy",
                    specialRequests: "",
                    fullName: "",
                    email: "",
                    phone: "",
                    selectedFlightData: null
                  });
                }}
                className="h-12"
              >
                Submit New Inquiry
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="py-20 bg-gray-50 relative">
      <div className="absolute top-0 inset-x-0 h-64 bg-[#002537] z-0 hidden md:block"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Card className="p-8 md:p-12 shadow-xl border-0">
          <SectionHeading 
            title={formData.selectedFlightData ? "Confirm Selected Flight Inquiry" : "Request a Tailored Quote"} 
            subtitle="Tell us about your journey, and we'll handle the logistics."
            centered
          />

          {/* Stepper */}
          <div className="flex justify-center items-center mb-10">
            {[1, 2, 3].map((item, index) => (
              <div key={item} className="flex items-center">
                <div className={clsx(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors",
                  step === item ? "bg-primary text-white" : 
                  step > item ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"
                )}>
                  {step > item ? <CheckCircle2 className="w-5 h-5" /> : item}
                </div>
                {index < 2 && (
                  <div className={clsx(
                    "w-16 md:w-32 h-1 mx-2 rounded",
                    step > item ? "bg-green-100" : "bg-gray-100"
                  )} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
            {/* Step 1: Trip Details */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <div className="flex gap-4 mb-4">
                  {["One Way", "Round Trip", "Multi-City"].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer select-none">
                      <input 
                        type="radio" 
                        name="tripType" 
                        value={type} 
                        checked={formData.tripType === type}
                        onChange={handleChange}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-sm font-medium text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                    <Input name="from" placeholder="Origin City or Airport" icon={<PlaneTakeoff className="h-4 w-4" />} value={formData.from} onChange={handleChange} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                    <Input name="to" placeholder="Destination City or Airport" icon={<PlaneLanding className="h-4 w-4" />} value={formData.to} onChange={handleChange} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Departure Date</label>
                    <Input type="date" name="departureDate" icon={<Calendar className="h-4 w-4" />} value={formData.departureDate} onChange={handleChange} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Return Date</label>
                    <Input type="date" name="returnDate" icon={<Calendar className="h-4 w-4" />} value={formData.returnDate} onChange={handleChange} disabled={formData.tripType === "One Way"} required={formData.tripType === "Round Trip"} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
                    <Input type="number" min="1" name="passengers" icon={<Users className="h-4 w-4" />} value={formData.passengers} onChange={handleChange} required />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Preferences */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cabin Class</label>
                  <select 
                    name="flightClass" 
                    value={formData.flightClass} 
                    onChange={handleChange}
                    className="flex h-12 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary border-solid"
                  >
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business</option>
                    <option>First Class</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests or Notes (Optional)</label>
                  <textarea 
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows={4}
                    className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-gray-400 border-solid"
                    placeholder="E.g., Extra baggage, specific airlines preferred, wheelchair assistance..."
                  ></textarea>
                </div>
              </div>
            )}

            {/* Step 3: Personal Info */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                {formData.selectedFlightData && (
                  <div className="bg-blue-50 border border-blue-100 rounded-md p-4 mb-4">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">Selected Flight Details</p>
                    <div className="flex justify-between items-center text-sm font-medium text-blue-900">
                      <span>{formData.selectedFlightData.airline} {formData.selectedFlightData.flightNumber}</span>
                      <span className="font-bold text-accent">${formData.selectedFlightData.price}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Route: {formData.from} → {formData.to} ({formData.departureDate})
                    </p>
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <Input name="fullName" placeholder="John Doe" value={formData.fullName} onChange={handleChange} required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <Input type="tel" name="phone" placeholder="+234 800 000 0000" value={formData.phone} onChange={handleChange} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <Input type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-md mt-6 border border-blue-100">
                  <p className="text-sm text-blue-800 font-medium">
                    By submitting this form, you will be redirected to WhatsApp to continue your booking with one of our expert agents.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-10 flex justify-between">
              {step > 1 ? (
                <Button type="button" variant="outline" onClick={prevStep}>Back</Button>
              ) : <div></div>}
              
              <Button type="submit" variant="primary" className="px-8" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : step === 3 ? "Submit & Continue to WhatsApp" : "Next Step"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}
export default function InquiryForm() {
  return (
    <Suspense fallback={
      <section id="quote" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <p className="text-gray-500">Loading inquiry form…</p>
        </div>
      </section>
    }>
      <InquiryFormInner />
    </Suspense>
  );
}
