"use client";

import { Bell, Search, Menu, LogOut } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { signOut } from "@/app/dashboard/login/actions";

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

      <div className="flex items-center gap-3 ml-auto">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-accent rounded-full border-2 border-white"></span>
        </button>

        {/* Sign Out */}
        <form action={signOut}>
          <button
            type="submit"
            title="Sign out"
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </form>
      </div>
    </header>
  );
}
