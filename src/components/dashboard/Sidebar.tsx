"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, Plane, Settings, LogOut, X } from "lucide-react";
import clsx from "clsx";

export function Sidebar({ isOpen, setIsOpen }: { isOpen?: boolean; setIsOpen?: (open: boolean) => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Leads & Clients", href: "/dashboard/leads", icon: Users },
    { name: "Bookings", href: "/dashboard/bookings", icon: Plane },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem("abbyto_agent_session");
    router.push("/dashboard/login");
  };

  const handleClose = () => {
    if (setIsOpen) setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity" 
          onClick={handleClose}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={clsx(
          "w-64 bg-[#002537] text-white flex-shrink-0 flex flex-col h-full border-r border-[#00364F] transition-transform duration-300 ease-in-out",
          // Layout context on mobile vs desktop
          "fixed md:relative inset-y-0 left-0 z-50 md:z-auto",
          // Translate positions
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="p-6 h-20 flex items-center justify-between border-b border-[#00364F]">
          <Link href="/" className="flex items-center" onClick={handleClose}>
            <Image src="/logo.png" alt="ABBYTO Logo" width={130} height={36} className="object-contain brightness-0 invert" />
          </Link>
          {setIsOpen && (
            <button 
              onClick={handleClose} 
              className="md:hidden text-gray-400 hover:text-white focus:outline-none"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto py-6">
          <p className="px-6 text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Navigation</p>
          <nav className="space-y-1 px-3">
            {links.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={handleClose}
                  className={clsx(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-white shadow-sm"
                      : "text-gray-300 hover:bg-[#00364F] hover:text-white"
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#00364F]">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center font-bold text-sm text-white flex-shrink-0">
              AS
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Agent Smith</p>
              <p className="text-xs text-gray-400">Senior Booking Agent</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent w-full px-2 py-1.5 rounded-md hover:bg-white/5 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}

