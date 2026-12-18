import React from "react";
const INFO_CONTENT = {
  pricing: {
    title: "Ticketing & Organizer Fees",
    body: ["Listing free community events on EventSphere is 100% free with zero platform charges.", "For paid ticketed events, EventSphere charges a flat 4.5% organizer fee plus payment gateway processing, with automated T+2 payouts directly to Indian bank accounts."],
    detail: "GST invoices and itemized payout reports are generated automatically for every event."
  },
  guidelines: {
    title: "Event Guidelines & Safety",
    body: ["Every organizer on EventSphere must provide accurate venue capacity, clear age restrictions, and verified local contact information.", "Large outdoor gatherings across Gujarat must comply with local municipal sound & safety clearances."],
    detail: "Questions on compliance? Reach our Gujarat curator desk anytime."
  },
  partnerships: {
    title: "Venue Partnerships",
    body: ["We partner with auditoriums, riverfront event parks, convention centers, and heritage lawns across Surat, Ahmedabad, Vadodara, Rajkot, and Gandhinagar.", "Partner venues receive box-office QR scanning hardware, real-time gate analytics, and preferred featured placement."],
    detail: "Partner inquiries: venues@eventsphere.in"
  },
  help: {
    title: "Help Center",
    body: ["All confirmed bookings are immediately accessible under My Bookings with an instant scannable QR entry pass.", "Need to update attendee contact details or transfer a pass? Contact support at least 12 hours before gates open."],
    detail: "Support Hours: Daily 9:00 AM \u2013 10:00 PM IST"
  },
  refunds: {
    title: "Refund & Cancellation Policy",
    body: ["If an event is postponed or cancelled by the organizer, 100% of your ticket value is automatically refunded to your original payment method within 5\u20137 business days.", "Attendee-initiated cancellations follow the specific organizer window listed at checkout."],
    detail: "Instant cancellation requests can be triggered directly from My Bookings."
  },
  contact: {
    title: "Contact EventSphere India",
    body: ["Headquarters: 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad, Gujarat 380009.", "Email: support@eventsphere.in \xB7 Organizer Desk: +91 79 4000 8492."],
    detail: "Follow our city curations across Surat, Ahmedabad, Vadodara, Rajkot & Gandhinagar."
  },
  privacy: {
    title: "Privacy Policy",
    body: ["EventSphere collects only the attendee name, email, and phone number required to issue verifiable event passes and send schedule updates.", "We never sell attendee contact data to third-party brokers."],
    detail: "Effective 2026 \xB7 EventSphere India Pvt. Ltd."
  },
  terms: {
    title: "Terms of Service",
    body: ["Tickets issued via EventSphere are valid exclusively for the listed date, venue, and tier.", "Duplicate or unauthorized resold QR codes will be invalidated automatically at the venue gate."],
    detail: "Governed by applicable Indian electronic ticketing regulations."
  }
};
function InfoModal({
  topic,
  onClose
}) {
  if (!topic) return null;
  const info = INFO_CONTENT[topic];
  return <div role="dialog" aria-modal="true" aria-label={info.title} className="fixed inset-0 z-50 bg-deep-navy/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}><div className="bg-light-surface rounded-xl border border-light-outline-variant shadow-2xl max-w-lg w-full p-6 sm:p-7" onClick={e => e.stopPropagation()}><div className="flex items-start justify-between gap-4 mb-4"><h2 className="font-headline text-headline-md text-deep-navy">{info.title}</h2><button type="button" onClick={onClose} aria-label="Close dialog" className="w-9 h-9 rounded-full bg-light-surface-container hover:bg-light-surface-container-high text-deep-navy flex items-center justify-center shrink-0 cursor-pointer"><span className="material-symbols-outlined text-title-md" aria-hidden="true">{"close"}</span></button></div><div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">{info.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><div className="mt-5 pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4"><span className="font-label text-label-sm text-light-primary">{info.detail}</span><button type="button" onClick={onClose} className="bg-light-primary hover:bg-brand-purple text-light-on-primary font-label text-label-md px-4 py-2 rounded-md transition-colors cursor-pointer shrink-0">{"Got It"}</button></div></div></div>;
}
export { InfoModal };
