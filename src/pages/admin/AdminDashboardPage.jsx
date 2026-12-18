import React from "react";
import { MetricCard } from "../../components/dashboard/MetricCard";
import { formatRupees } from "../../utils/formatRupees";

export function AdminDashboardPage({ events, bookings }) {
  const confirmedBookings = bookings.filter((booking) => booking.status === "Confirmed");
  const grossValue = confirmedBookings.reduce((total, booking) => total + booking.totalAmount, 0);
  const metrics = [
    { label: "Published events", value: events.length, icon: "event" },
    { label: "Confirmed bookings", value: confirmedBookings.length, icon: "confirmation_number" },
    { label: "Attendee accounts", value: "—", icon: "group" },
    { label: "Booking value", value: formatRupees(grossValue), icon: "payments" },
  ];

  return (
    <section className="min-h-[75vh] bg-light-surface-container-low py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-label text-label-sm uppercase tracking-wide text-light-primary">Administrator</p>
          <h1 className="mt-2 font-headline text-headline-lg-mobile text-deep-navy md:text-headline-lg">Platform overview</h1>
          <p className="mt-2 font-body text-body-md text-light-on-surface-variant">A summary of event and booking data saved in this browser.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
        </div>
        <div className="mt-8 overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface">
          <div className="border-b border-light-outline-variant px-5 py-4"><h2 className="font-title text-title-lg text-deep-navy">Recently added events</h2></div>
          <ul className="divide-y divide-light-outline-variant">
            {events.slice(0, 5).map((event) => <li key={event.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-4"><span className="font-label text-label-md text-deep-navy">{event.title}</span><span className="font-body text-body-sm text-light-on-surface-variant">{event.city} · {event.dateDisplay}</span></li>)}
          </ul>
        </div>
        <p className="mt-5 font-body text-body-sm text-light-on-surface-variant">Authentication and platform data are currently frontend-only. Connect an API to enable production administration.</p>
      </div>
    </section>
  );
}
