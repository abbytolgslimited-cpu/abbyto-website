import Link from "next/link";
import { Plane, ArrowLeft, Clock, CheckCircle2, Circle } from "lucide-react";
import { Card } from "@/components/ui/Card";

const roadmap = [
  { label: "Leads & Client Management", done: true },
  { label: "Dashboard Overview & Analytics", done: true },
  { label: "Agent Settings & Configuration", done: true },
  { label: "Bookings Management Module", done: false },
  { label: "Invoice & Payment Tracking", done: false },
  { label: "Real-time Flight Data Integration", done: false },
];

export default function BookingsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      {/* Icon */}
      <div className="relative mb-8">
        <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Plane className="h-12 w-12 text-primary" />
        </div>
        <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-amber-100 border-2 border-white flex items-center justify-center">
          <Clock className="h-4 w-4 text-amber-500" />
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-3xl font-heading font-bold text-gray-900 mb-3 text-center">
        Bookings Module
      </h1>
      <p className="text-gray-500 text-center max-w-md mb-2">
        This section is currently under active development and will be available
        in an upcoming release.
      </p>
      <p className="text-sm text-gray-400 text-center max-w-sm mb-10">
        For now, all client flight requests are managed through the{" "}
        <Link
          href="/dashboard/leads"
          className="text-primary font-medium hover:underline"
        >
          Leads &amp; Clients
        </Link>{" "}
        section.
      </p>

      {/* Roadmap card */}
      <Card className="w-full max-w-md p-6 mb-8">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
          Platform Roadmap
        </p>
        <ul className="space-y-3">
          {roadmap.map((item) => (
            <li key={item.label} className="flex items-center gap-3 text-sm">
              {item.done ? (
                <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
              ) : (
                <Circle className="h-5 w-5 text-gray-300 flex-shrink-0" />
              )}
              <span
                className={
                  item.done ? "text-gray-700 font-medium" : "text-gray-400"
                }
              >
                {item.label}
              </span>
              {!item.done && item.label === "Bookings Management Module" && (
                <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full">
                  Coming Soon
                </span>
              )}
            </li>
          ))}
        </ul>
      </Card>

      {/* Back button */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-blue-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Return to Dashboard Overview
      </Link>
    </div>
  );
}
