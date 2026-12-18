import React from "react";

export function MetricCard({ label, value, icon }) {
  return (
    <article className="rounded-xl border border-light-outline-variant bg-light-surface p-5 shadow-sm">
      <span className="material-symbols-outlined text-2xl text-light-primary" aria-hidden="true">{icon}</span>
      <p className="mt-4 font-body text-body-sm text-light-on-surface-variant">{label}</p>
      <p className="mt-1 font-headline text-headline-md text-deep-navy">{value}</p>
    </article>
  );
}
