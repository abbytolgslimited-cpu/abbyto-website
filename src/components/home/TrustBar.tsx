import { ShieldCheck, Users, Clock, Globe } from "lucide-react";

export default function TrustBar() {
  return (
    <div className="bg-white border-y border-gray-100 py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-gray-100">
          <div className="flex flex-col items-center text-center px-4">
            <Users className="h-8 w-8 text-secondary mb-3" />
            <h3 className="font-heading font-bold text-gray-900 text-xl">500+</h3>
            <p className="text-sm text-gray-500 font-medium">Corporate Clients</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 md:border-l md:border-gray-100">
            <Globe className="h-8 w-8 text-secondary mb-3" />
            <h3 className="font-heading font-bold text-gray-900 text-xl">200+</h3>
            <p className="text-sm text-gray-500 font-medium">Global Destinations</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 border-t pt-8 md:border-t-0 md:pt-0">
            <ShieldCheck className="h-8 w-8 text-secondary mb-3" />
            <h3 className="font-heading font-bold text-gray-900 text-xl">100%</h3>
            <p className="text-sm text-gray-500 font-medium">Secure Bookings</p>
          </div>
          <div className="flex flex-col items-center text-center px-4 border-t pt-8 md:border-t-0 md:pt-0 md:border-l md:border-gray-100">
            <Clock className="h-8 w-8 text-secondary mb-3" />
            <h3 className="font-heading font-bold text-gray-900 text-xl">24/7</h3>
            <p className="text-sm text-gray-500 font-medium">Concierge Support</p>
          </div>
        </div>
      </div>
    </div>
  );
}
