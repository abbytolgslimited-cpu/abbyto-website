import * as React from "react";
import { cn } from "@/lib/utils";

export interface StatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: "confirmed" | "pending" | "in-transit" | "delayed";
}

export function StatusChip({ status, className, ...props }: StatusChipProps) {
  const styles = {
    confirmed: "bg-green-100 text-green-800 border-green-200",
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    "in-transit": "bg-blue-100 text-blue-800 border-blue-200",
    delayed: "bg-red-100 text-red-800 border-red-200",
  };

  const labels = {
    confirmed: "Confirmed",
    pending: "Pending",
    "in-transit": "In Transit",
    delayed: "Delayed",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        styles[status],
        className
      )}
      {...props}
    >
      {labels[status]}
    </span>
  );
}
