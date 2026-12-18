import React from "react";
import { useState } from "react";
import { PROMO_CODES } from "../../data/eventsData";
import { SafeImage } from "../../components/common/SafeImage";
function BookingPage({
  event,
  user,
  onBack,
  onConfirmBooking,
  onViewBookings
}) {
  const [quantities, setQuantities] = useState(() => {
    const initial = {};
    event.tiers.forEach((tier, index) => {
      initial[tier.id] = index === 0 ? 1 : 0;
    });
    return initial;
  });
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoFeedback, setPromoFeedback] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const selectedLines = event.tiers.filter(tier => (quantities[tier.id] || 0) > 0).map(tier => ({
    tierId: tier.id,
    tierName: tier.name,
    quantity: quantities[tier.id] || 0,
    unitPrice: tier.price
  }));
  const totalTickets = selectedLines.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = selectedLines.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const convenienceFee = totalTickets > 0 ? Math.round(subtotal * 0.06) : 0;
  const promoMeta = appliedPromo ? PROMO_CODES[appliedPromo] : void 0;
  const discount = promoMeta ? Math.round(subtotal * (promoMeta.discountPercent / 100)) : 0;
  const totalAmount = Math.max(0, subtotal + convenienceFee - discount);
  const updateQty = (tierId, maxAvail, delta) => {
    setFormError("");
    setQuantities(prev => {
      const current = prev[tierId] || 0;
      const next = Math.max(0, Math.min(Math.min(10, maxAvail), current + delta));
      return {
        ...prev,
        [tierId]: next
      };
    });
  };
  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoFeedback(`Applied: ${PROMO_CODES[code].label}`);
    } else {
      setAppliedPromo(null);
      setPromoFeedback("Invalid code. Try GUJARAT10 or EVENT15.");
    }
  };
  const handleSubmit = e => {
    e.preventDefault();
    setFormError("");
    if (totalTickets === 0) {
      setFormError("Please select at least 1 ticket before confirming.");
      return;
    }
    if (name.trim().length < 2) {
      setFormError("Please enter the attendee full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address for ticket delivery.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    const codeNum = Math.floor(1e3 + Math.random() * 9e3);
    const now = new Date();
    const bookedAt = now.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
    const newBooking = {
      id: `bk-${Date.now()}`,
      bookingCode: `ES-2026-${codeNum}`,
      eventId: event.id,
      eventTitle: event.title,
      eventDateDisplay: event.dateDisplay,
      eventVenue: event.venue,
      eventCity: event.city,
      eventImageUrl: event.imageUrl,
      attendeeName: name.trim(),
      attendeeEmail: email.trim(),
      attendeePhone: phone.trim(),
      tiers: selectedLines,
      subtotal,
      convenienceFee,
      discount,
      totalAmount,
      promoApplied: appliedPromo || void 0,
      bookedAt,
      status: "Confirmed"
    };
    onConfirmBooking(newBooking);
    setConfirmedBooking(newBooking);
  };
  if (confirmedBooking) {
    return <div className="bg-light-surface-container-low min-h-[75vh] py-12 lg:py-16"><div className="max-w-2xl mx-auto px-4 sm:px-6"><div className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm overflow-hidden"><div className="bg-deep-navy text-pure-white p-8 text-center"><div className="w-14 h-14 rounded-full bg-success-soft text-success mx-auto mb-4 flex items-center justify-center"><span className="material-symbols-outlined text-3xl" aria-hidden="true">{"check_circle"}</span></div><h1 className="font-headline text-headline-md text-pure-white">{"Booking Confirmed!"}</h1><p className="font-body text-body-md text-dark-on-surface-variant mt-1.5">{"Your digital tickets have been issued for "}{confirmedBooking.attendeeName}{"."}</p></div><div className="p-6 sm:p-8 flex flex-col gap-6"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-light-outline-variant"><div><span className="font-label text-label-sm text-light-on-surface-variant">{"Booking Reference"}</span><p className="font-headline text-title-lg text-light-primary tabular-nums">{confirmedBooking.bookingCode}</p></div><span className="inline-flex items-center gap-1.5 bg-success-soft text-success font-label text-label-md px-3 py-1 rounded-md self-start"><span className="material-symbols-outlined text-title-md" aria-hidden="true">{"qr_code_2"}</span><span>{"Ready for Entry"}</span></span></div><div className="flex items-start gap-4"><SafeImage src={confirmedBooking.eventImageUrl} alt={confirmedBooking.eventTitle} fallbackLabel={confirmedBooking.eventTitle} className="w-24 h-20 rounded-md object-cover shrink-0" /><div><h2 className="font-title text-title-lg text-deep-navy">{confirmedBooking.eventTitle}</h2><p className="font-label text-label-md text-light-primary mt-1 tabular-nums">{confirmedBooking.eventDateDisplay}</p><p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">{confirmedBooking.eventCity}{" \u2022 "}{confirmedBooking.eventVenue}</p></div></div><div className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-4 flex flex-col gap-2">{confirmedBooking.tiers.map(line => <div key={line.tierId} className="flex items-center justify-between font-body text-body-md text-deep-navy"><span>{line.quantity}{" \xD7 "}{line.tierName}</span><span className="tabular-nums font-semibold">{"\u20B9"}{(line.quantity * line.unitPrice).toLocaleString("en-IN")}</span></div>)}<div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant pt-2 border-t border-light-outline-variant"><span>{"Convenience & Platform Fee"}</span><span className="tabular-nums">{"\u20B9"}{confirmedBooking.convenienceFee.toLocaleString("en-IN")}</span></div>{confirmedBooking.discount > 0 && <div className="flex items-center justify-between font-body text-body-sm text-success"><span>{"Promo Discount ("}{confirmedBooking.promoApplied}{")"}</span><span className="tabular-nums">{"-\u20B9"}{confirmedBooking.discount.toLocaleString("en-IN")}</span></div>}<div className="flex items-center justify-between font-title text-title-lg text-deep-navy pt-2 border-t border-light-outline-variant"><span>{"Total Paid"}</span><span className="tabular-nums">{"\u20B9"}{confirmedBooking.totalAmount.toLocaleString("en-IN")}</span></div></div><div className="flex flex-col sm:flex-row gap-3"><button type="button" onClick={onViewBookings} className="flex-1 inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-brand-purple text-light-on-primary font-label text-label-lg px-5 py-3 rounded-md transition-colors cursor-pointer"><span>{"Go to My Bookings"}</span></button><button type="button" onClick={onBack} className="inline-flex items-center justify-center bg-light-surface-container hover:bg-light-surface-container-high text-deep-navy font-label text-label-lg px-5 py-3 rounded-md transition-colors cursor-pointer">{"Back to Event"}</button></div></div></div></div></div>;
  }
  return <div className="bg-light-surface-container-low min-h-[75vh] pb-16"><div className="bg-light-surface border-b border-light-outline-variant"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4"><button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-deep-navy cursor-pointer"><span className="material-symbols-outlined text-title-md" aria-hidden="true">{"arrow_back"}</span><span>{"Back to Event Details"}</span></button><span className="font-label text-label-md text-light-on-surface-variant">{"Step 1 of 1 \xB7 Select Tickets & Attendee Info"}</span></div></div><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8"><div className="mb-8"><h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">{"Select Your Tickets"}</h1><p className="font-body text-body-md text-light-on-surface-variant mt-1">{event.title}{" \xB7 "}{event.dateDisplay}{" \xB7 "}{event.city}</p></div><form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"><div className="lg:col-span-8 flex flex-col gap-6"><section className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6"><h2 className="font-title text-title-lg text-deep-navy mb-4">{"1. Choose Ticket Passes"}</h2><div className="flex flex-col gap-4">{event.tiers.map(tier => {
                const qty = quantities[tier.id] || 0;
                return <div key={tier.id} className={`p-4 sm:p-5 rounded-lg border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${qty > 0 ? "bg-brand-purple-soft/40 border-brand-purple" : "bg-light-surface-container-low border-light-outline-variant"}`}><div className="flex-1"><div className="flex items-center gap-2.5 flex-wrap"><h3 className="font-title text-title-md text-deep-navy">{tier.name}</h3><span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">{tier.available}{" passes remaining"}</span></div><p className="font-body text-body-sm text-light-on-surface-variant mt-1">{tier.description}</p><p className="font-title text-title-md text-deep-navy mt-2 tabular-nums">{"\u20B9"}{tier.price.toLocaleString("en-IN")}</p></div><div className="flex items-center gap-2 shrink-0"><button type="button" onClick={() => updateQty(tier.id, tier.available, -1)} aria-label={`Decrease quantity for ${tier.name}`} disabled={qty === 0} className="w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface text-deep-navy hover:bg-light-surface-container disabled:opacity-40 flex items-center justify-center cursor-pointer"><span className="material-symbols-outlined text-title-md" aria-hidden="true">{"remove"}</span></button><span className="w-10 text-center font-title text-title-md text-deep-navy tabular-nums">{qty}</span><button type="button" onClick={() => updateQty(tier.id, tier.available, 1)} aria-label={`Increase quantity for ${tier.name}`} disabled={qty >= Math.min(10, tier.available)} className="w-10 h-10 rounded-md bg-light-primary hover:bg-brand-purple text-light-on-primary disabled:opacity-40 flex items-center justify-center cursor-pointer"><span className="material-symbols-outlined text-title-md" aria-hidden="true">{"add"}</span></button></div></div>;
              })}</div></section><section className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6"><h2 className="font-title text-title-lg text-deep-navy mb-4">{"2. Attendee Information"}</h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div className="sm:col-span-2"><label htmlFor="attendee-name" className="block font-label text-label-md text-deep-navy mb-1.5">{"Full Name"}</label><input id="attendee-name" type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Aarav Patel" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="attendee-email" className="block font-label text-label-md text-deep-navy mb-1.5">{"Email Address (for e-ticket)"}</label><input id="attendee-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="aarav@example.com" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="attendee-phone" className="block font-label text-label-md text-deep-navy mb-1.5">{"Mobile Number"}</label><input id="attendee-phone" type="tel" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98250 00000" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div></div></section></div><aside className="lg:col-span-4 lg:sticky lg:top-28 bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6 flex flex-col gap-5"><h2 className="font-title text-title-lg text-deep-navy">{"Order Summary"}</h2><div className="flex items-center gap-3 pb-4 border-b border-light-outline-variant"><SafeImage src={event.imageUrl} alt={event.imageAlt} fallbackLabel={event.title} className="w-16 h-14 rounded-md object-cover shrink-0" /><div className="min-w-0"><p className="font-title text-title-md text-deep-navy truncate">{event.title}</p><p className="font-body text-body-sm text-light-on-surface-variant truncate">{event.city}{" \u2022 "}{event.venue}</p></div></div>{selectedLines.length === 0 ? <p className="font-body text-body-md text-light-on-surface-variant">{"No tickets selected yet. Add at least one pass on the left."}</p> : <div className="flex flex-col gap-2.5">{selectedLines.map(line => <div key={line.tierId} className="flex items-center justify-between font-body text-body-md text-deep-navy"><span>{line.quantity}{" \xD7 "}{line.tierName}</span><span className="tabular-nums font-semibold">{"\u20B9"}{(line.quantity * line.unitPrice).toLocaleString("en-IN")}</span></div>)}</div>}<div className="pt-3 border-t border-light-outline-variant"><label htmlFor="promo-code" className="block font-label text-label-sm text-light-on-surface-variant mb-1.5">{"Promo Code (try GUJARAT10)"}</label><div className="flex gap-2"><input id="promo-code" type="text" value={promoInput} onChange={e => setPromoInput(e.target.value)} placeholder="Enter code" className="flex-1 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-deep-navy uppercase focus:outline-none focus:border-brand-purple" /><button type="button" onClick={handleApplyPromo} className="px-4 py-2 rounded-md bg-light-surface-container hover:bg-light-surface-container-high font-label text-label-md text-deep-navy transition-colors cursor-pointer">{"Apply"}</button></div>{promoFeedback && <p className={`font-body text-body-sm mt-1.5 ${appliedPromo ? "text-success" : "text-error"}`}>{promoFeedback}</p>}</div><div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2"><div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant"><span>{"Subtotal ("}{totalTickets}{" "}{totalTickets === 1 ? "ticket" : "tickets"}{")"}</span><span className="tabular-nums">{"\u20B9"}{subtotal.toLocaleString("en-IN")}</span></div><div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant"><span>{"Booking & Convenience Fee (6%)"}</span><span className="tabular-nums">{"\u20B9"}{convenienceFee.toLocaleString("en-IN")}</span></div>{discount > 0 && <div className="flex items-center justify-between font-body text-body-sm text-success"><span>{"Promo Savings"}</span><span className="tabular-nums">{"-\u20B9"}{discount.toLocaleString("en-IN")}</span></div>}<div className="flex items-center justify-between font-headline text-title-lg text-deep-navy pt-2 border-t border-light-outline-variant"><span>{"Total Payable"}</span><span className="tabular-nums">{"\u20B9"}{totalAmount.toLocaleString("en-IN")}</span></div></div>{formError && <div className="p-3 rounded-md bg-error-soft text-error font-body text-body-sm" role="alert">{formError}</div>}<button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-brand-purple text-light-on-primary font-label text-label-lg px-5 py-3.5 rounded-md shadow-sm transition-colors cursor-pointer"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">{"lock"}</span><span>{"Confirm & Pay \u20B9"}{totalAmount.toLocaleString("en-IN")}</span></button></aside></form></div></div>;
}
export { BookingPage };
