import { Bell, Search, Menu } from "lucide-react";
import { Input } from "@/components/ui/Input";

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 flex-shrink-0">
      <button 
        onClick={onMenuClick}
        className="p-2 -ml-2 text-gray-500 hover:text-gray-700 md:hidden focus:outline-none"
        aria-label="Open sidebar"
      >
        <Menu className="h-6 w-6" />
      </button>

      <div className="w-96 hidden md:block">
        <Input 
          placeholder="Search leads, bookings..." 
          icon={<Search className="h-4 w-4" />} 
          className="bg-gray-50 border-none h-10"
        />
      </div>
      
      <div className="flex items-center gap-4 ml-auto">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-accent rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}

