"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import {
  Search,
  MessageCircle,
  Download,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Loader,
  Edit2
} from "lucide-react";
import { updateInquiryStatus, updateInquiryNotes } from "@/app/actions/inquiries";

interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  tripType: string;
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  flightClass: string;
  status: "pending" | "confirmed" | "in-transit" | "delayed";
  createdAt: string;
  notes?: string;
  specialRequests?: string;
  selectedFlightData?: {
    flightNumber: string;
    airline: string;
    price: number;
    departureTime: string;
    arrivalTime: string;
    duration: string;
  } | null;
}

export default function LeadsTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState<keyof Lead>("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Expandable lead details
  const [expandedLeadId, setExpandedLeadId] = useState<string | null>(null);
  const [notesInput, setNotesInput] = useState<Record<string, string>>({});
  const [isSavingNotes, setIsSavingNotes] = useState<Record<string, boolean>>({});

  const statuses = ["All", "pending", "confirmed", "in-transit", "delayed"];

  // Fetch inquiries from API
  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/inquiries");
      if (!res.ok) {
        throw new Error("Failed to load inquiries.");
      }
      const data = await res.json();
      setLeads(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred while loading leads.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Update Status in local JSON
  const handleUpdateStatus = async (id: string, status: Lead["status"]) => {
    try {
      const success = await updateInquiryStatus(id, status);
      if (success) {
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status } : l))
        );
      } else {
        alert("Failed to update status.");
      }
    } catch (err) {
      console.error(err);
      alert("Error saving status.");
    }
  };

  // Update Notes in local JSON
  const handleSaveNotes = async (id: string) => {
    const noteContent = notesInput[id] || "";
    setIsSavingNotes((prev) => ({ ...prev, [id]: true }));
    
    try {
      const success = await updateInquiryNotes(id, noteContent);
      if (success) {
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, notes: noteContent } : l))
        );
        alert("Notes saved successfully!");
      } else {
        alert("Failed to save notes.");
      }
    } catch (err) {
      console.error(err);
      alert("Error saving notes.");
    } finally {
      setIsSavingNotes((prev) => ({ ...prev, [id]: false }));
    }
  };

  const filtered = leads
    .filter((l) => {
      const matchSearch =
        l.fullName.toLowerCase().includes(search.toLowerCase()) ||
        l.id.toLowerCase().includes(search.toLowerCase()) ||
        l.to.toLowerCase().includes(search.toLowerCase()) ||
        l.from.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "All" || l.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      const valA = String(a[sortKey] || "");
      const valB = String(b[sortKey] || "");
      return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });

  const handleSort = (key: keyof Lead) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ col }: { col: keyof Lead }) =>
    sortKey === col ? (
      sortDir === "asc" ? <ChevronUp className="h-3 w-3 inline ml-1" /> : <ChevronDown className="h-3 w-3 inline ml-1" />
    ) : null;

  const exportCSV = () => {
    const headers = ["ID", "Name", "Email", "Phone", "From", "To", "Travel Date", "Passengers", "Class", "Status", "Created"];
    const rows = filtered.map((l) =>
      [
        l.id,
        l.fullName,
        l.email,
        l.phone,
        l.from,
        l.to,
        l.departureDate,
        l.passengers,
        l.flightClass,
        l.status,
        new Date(l.createdAt).toLocaleDateString()
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "abbyto_leads.csv";
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">Leads & Clients</h1>
          <p className="text-gray-500 text-sm">
            {filtered.length} of {leads.length} leads shown
          </p>
        </div>
        <Button variant="outline" onClick={exportCSV} className="gap-2 self-start sm:self-auto" disabled={filtered.length === 0}>
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search by name, ID or airport code..."
            icon={<Search className="h-4 w-4" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter className="h-4 w-4 text-gray-400 flex-shrink-0" />
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors capitalize whitespace-nowrap ${
                  statusFilter === s
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-accent rounded-lg p-4">
          {error}
        </div>
      )}

      {/* Table */}
      <Card className="overflow-hidden border-0 shadow-sm bg-white">
        {isLoading ? (
          <div className="flex items-center justify-center py-20 text-gray-400 gap-2">
            <Loader className="h-5 w-5 animate-spin" /> Loading leads...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 w-10"></th>
                  {[
                    { label: "Lead ID", key: "id" },
                    { label: "Client Name", key: "fullName" },
                    { label: "Route", key: "from" },
                    { label: "Travel Date", key: "departureDate" },
                    { label: "Pax / Class", key: "passengers" },
                    { label: "Status", key: "status" },
                    { label: "Date Added", key: "createdAt" },
                    { label: "Actions", key: null },
                  ].map((col) => (
                    <th
                      key={col.label}
                      className={`px-4 py-3 font-semibold ${
                        col.key ? "cursor-pointer select-none hover:text-gray-800" : ""
                      }`}
                      onClick={() => col.key && handleSort(col.key as keyof Lead)}
                    >
                      <span className="flex items-center">
                        {col.label} {col.key && <SortIcon col={col.key as keyof Lead} />}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-gray-400">
                      No leads match your search criteria.
                    </td>
                  </tr>
                ) : (
                  filtered.map((lead) => {
                    const waMsg = encodeURIComponent(
                      `Hi ${lead.fullName}, this is ABBYTO regarding your flight inquiry ${lead.id} from ${lead.from} to ${lead.to} on ${lead.departureDate}.`
                    );
                    const isExpanded = expandedLeadId === lead.id;

                    return (
                      <optgroup key={lead.id} label={lead.id} className="no-label-group">
                        <tr 
                          className={`hover:bg-gray-50/80 transition-colors cursor-pointer ${
                            isExpanded ? "bg-gray-50" : ""
                          }`}
                          onClick={() => setExpandedLeadId(isExpanded ? null : lead.id)}
                        >
                          <td className="px-4 py-3">
                            {isExpanded ? (
                              <ChevronDown className="h-4 w-4 text-gray-400" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-gray-400" />
                            )}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-gray-700">
                            {lead.id}
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900">{lead.fullName}</div>
                            <div className="text-xs text-gray-400">{lead.email}</div>
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-800">
                            {lead.from} → {lead.to}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{lead.departureDate}</td>
                          <td className="px-4 py-3 text-gray-600">
                            {lead.passengers} / {lead.flightClass}
                          </td>
                          <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                            <select
                              value={lead.status}
                              onChange={(e) => handleUpdateStatus(lead.id, e.target.value as Lead["status"])}
                              className="text-xs border-gray-200 rounded-md focus:ring-primary focus:border-primary bg-white border px-2.5 py-1"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="in-transit">In Transit</option>
                              <option value="delayed">Delayed</option>
                            </select>
                          </td>
                          <td className="px-4 py-3 text-gray-500 text-xs">
                            {new Date(lead.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                            <a
                              href={`https://wa.me/${lead.phone.replace(/\D/g, "")}?text=${waMsg}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#25D366]/10 text-[#1DA851] hover:bg-[#25D366]/20 px-3 py-1.5 rounded-md transition-colors"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              WhatsApp
                            </a>
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr className="bg-gray-50/50" onClick={(e) => e.stopPropagation()}>
                            <td colSpan={9} className="px-6 py-4 border-t border-gray-100">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                                <div className="space-y-2">
                                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                    Contact &amp; Trip Info
                                  </p>
                                  <p><span className="font-medium text-gray-600">Email:</span> {lead.email}</p>
                                  <p><span className="font-medium text-gray-600">Phone:</span> {lead.phone}</p>
                                  <p><span className="font-medium text-gray-600">Trip Type:</span> {lead.tripType}</p>
                                  
                                  {lead.selectedFlightData && (
                                    <div className="mt-4 p-3.5 bg-blue-50 border border-blue-100 rounded-md text-blue-900 max-w-sm">
                                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1">
                                        Selected Flight Details
                                      </p>
                                      <p className="font-semibold text-sm">
                                        {lead.selectedFlightData.airline} {lead.selectedFlightData.flightNumber}
                                      </p>
                                      <p className="text-xs text-blue-800">
                                        Duration: {lead.selectedFlightData.duration} | Price: ${lead.selectedFlightData.price}
                                      </p>
                                    </div>
                                  )}
                                </div>
                                <div className="space-y-4">
                                  <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                      User Special Requests
                                    </p>
                                    <p className="text-gray-700 italic bg-white p-2.5 rounded border border-gray-200 min-h-[50px] leading-relaxed">
                                      {lead.specialRequests || "None provided"}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                      Agent Notes (Internal)
                                    </p>
                                    <div className="flex gap-2 items-start">
                                      <textarea
                                        value={
                                          notesInput[lead.id] !== undefined
                                            ? notesInput[lead.id]
                                            : lead.notes || ""
                                        }
                                        onChange={(e) =>
                                          setNotesInput({ ...notesInput, [lead.id]: e.target.value })
                                        }
                                        className="flex-1 text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary p-2 border bg-white resize-none"
                                        placeholder="Add internal notes about this booking..."
                                        rows={2}
                                      />
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-10 px-4 self-stretch flex items-center gap-1"
                                        onClick={() => handleSaveNotes(lead.id)}
                                        disabled={isSavingNotes[lead.id]}
                                      >
                                        <Edit2 className="h-3 w-3" />
                                        {isSavingNotes[lead.id] ? "Saving..." : "Save"}
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </optgroup>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      
      {/* CSS style to remove default optgroup visual elements in table rendering */}
      <style jsx global>{`
        .no-label-group {
          display: table-row-group;
        }
      `}</style>
    </div>
  );
}
