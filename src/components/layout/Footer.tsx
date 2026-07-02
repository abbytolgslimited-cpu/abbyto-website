import Link from "next/link";
import { PlaneTakeoff, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#002537] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <PlaneTakeoff className="h-8 w-8 text-secondary" />
              <span className="text-2xl font-heading font-bold tracking-tight">ABBYTO</span>
            </div>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed pr-8">
              Elevating global logistics and travel through precision, reliability, and world-class service. We bridge the gap between global cargo solutions and executive passenger aviation.
            </p>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-secondary" />
                <span>+234 803 727 5490</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-secondary" />
                <span>support@abbyto.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-secondary" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link href="/flights" className="hover:text-secondary transition-colors">Search Flights</Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-secondary transition-colors">Popular Destinations</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary transition-colors">Contact Support</Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-secondary transition-colors">Agent Portal</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Connect</h3>
            <p className="text-sm text-gray-300 mb-4">
              Join our network of logistics professionals and global travelers.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border border-white/20 rounded-md px-4 py-2.5 text-sm w-full focus:outline-none focus:border-secondary text-white placeholder-gray-400"
              />
              <button 
                type="button"
                className="bg-secondary text-[#002537] px-4 py-2.5 rounded-md font-medium hover:bg-white transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} ABBYTO Logistic & Global Services. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Agent Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
