export const dynamic = "force-dynamic";

import { Card } from "@/components/ui/Card";
import { StatusChip } from "@/components/ui/StatusChip";
import { Users, Plane, DollarSign, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getInquiries } from "@/app/actions/inquiries";

// Relative time formatting helper
function getRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return "yesterday";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return "some time ago";
  }
}

export default async function DashboardOverview() {
  const inquiries = await getInquiries();

  // 1. Calculate real metrics
  const totalLeads = inquiries.length;
  
  const activeBookings = inquiries.filter(
    (i) => i.status === "confirmed" || i.status === "in-transit"
  ).length;

  // Revenue calculation: Sum prices of confirmed flights * passengers
  const mtdRevenueVal = inquiries
    .filter((i) => i.status === "confirmed")
    .reduce((sum, i) => {
      const price = i.selectedFlightData?.price || 650; // default to $650 fallback if general request
      return sum + (price * i.passengers);
    }, 0);

  // Format revenue as currency
  const mtdRevenue = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(mtdRevenueVal);

  const metrics = [
    { title: "Total Leads", value: totalLeads.toString(), trend: "+12%", icon: Users },
    { title: "Active Bookings", value: activeBookings.toString(), trend: "+5%", icon: Plane },
    { title: "Revenue (MTD)", value: mtdRevenue, trend: "+18%", icon: DollarSign },
  ];

  // Slice top 5 recent inquiries
  const recentLeads = inquiries.slice(0, 5).map((i) => ({
    id: i.id,
    name: i.fullName,
    route: `${i.from} to ${i.to}`,
    status: i.status,
    date: getRelativeTime(i.createdAt),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back, Agent. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.title} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-green-600 flex items-center">
                  {metric.trend} <ArrowUpRight className="h-4 w-4 ml-1" />
                </span>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">{metric.title}</h3>
              <p className="text-3xl font-heading font-bold text-gray-900 mt-1">{metric.value}</p>
            </Card>
          );
        })}
      </div>

      {/* Recent Leads Table */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-heading font-semibold text-gray-900">Recent Leads</h2>
          <Link href="/dashboard/leads" className="text-sm font-medium text-primary hover:text-blue-800">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          {recentLeads.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-sm">
              No inquiries found. They will appear here when submitted.
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                <tr>
                  <th className="px-6 py-3 font-medium">Lead ID</th>
                  <th className="px-6 py-3 font-medium">Client Name</th>
                  <th className="px-6 py-3 font-medium">Requested Route</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{lead.id}</td>
                    <td className="px-6 py-4">{lead.name}</td>
                    <td className="px-6 py-4 text-gray-600">{lead.route}</td>
                    <td className="px-6 py-4">
                      <StatusChip status={lead.status as "confirmed" | "pending" | "in-transit" | "delayed"} />
                    </td>
                    <td className="px-6 py-4 text-gray-500">{lead.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
}
