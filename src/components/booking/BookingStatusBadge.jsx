import React from "react";

export function BookingStatusBadge({ status }) {
  const statusStyle = status === "Confirmed" ? "bg-success-soft text-success" : "bg-error-soft text-error";
  return <span className={`rounded-md px-2.5 py-0.5 font-label text-label-sm ${statusStyle}`}>{status}</span>;
}
