import React from "react";
import { useState } from "react";
import { HERO_SLIDES, POPULAR_CITIES } from "../../data/eventsData";
const BANNER_PRESETS = [{
  label: "Live Music & Concert Stage",
  url: HERO_SLIDES[0].imageUrl
}, {
  label: "Garba & Cultural Festival",
  url: HERO_SLIDES[1].imageUrl
}, {
  label: "Theatre & Classical Stage",
  url: HERO_SLIDES[2].imageUrl
}, {
  label: "Tech Summit & Conference",
  url: HERO_SLIDES[3].imageUrl
}];
function CreateEventPage({
  user,
  onPublishEvent,
  onCancel
}) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Music");
  const [city, setCity] = useState("Surat");
  const [venue, setVenue] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [dateDisplay, setDateDisplay] = useState("Sat, 09 Jan \u2022 7:00 PM");
  const [timeDisplay, setTimeDisplay] = useState("7:00 PM \u2013 10:00 PM");
  const [organizerName, setOrganizerName] = useState(user?.role === "organizer" ? user.name : "Gujarat Live Collective");
  const [description, setDescription] = useState("");
  const [standardPrice, setStandardPrice] = useState("499");
  const [vipPrice, setVipPrice] = useState("1299");
  const [bannerUrl, setBannerUrl] = useState(BANNER_PRESETS[0].url);
  const [error, setError] = useState("");
  const handleSubmit = e => {
    e.preventDefault();
    setError("");
    if (title.trim().length < 4) {
      setError("Please enter an event title of at least 4 characters.");
      return;
    }
    if (venue.trim().length < 3) {
      setError("Please enter a venue name.");
      return;
    }
    const std = Math.max(0, Number(standardPrice) || 499);
    const vip = Math.max(std, Number(vipPrice) || std * 2);
    const newEvent = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      category,
      categoryLabel: category,
      city,
      venue: venue.trim(),
      fullAddress: fullAddress.trim() || `${venue.trim()}, ${city}, Gujarat`,
      dateDisplay: dateDisplay.trim() || "Sat, 09 Jan \u2022 7:00 PM",
      isoDate: "2027-01-09",
      dateBucket: "month",
      timeDisplay: timeDisplay.trim() || "7:00 PM \u2013 10:00 PM",
      duration: "3 hrs",
      startingPrice: std,
      priceLabel: "Starting at",
      imageUrl: bannerUrl,
      imageAlt: `${title.trim()} event banner`,
      organizerId: "org-1",
      organizerName: organizerName.trim() || "Gujarat Live Collective",
      description: description.trim() || `Join us in ${city} at ${venue.trim()} for ${title.trim()}\u2014curated live for the local community on EventSphere.`,
      highlights: ["Instant digital QR pass upon booking", `Hosted live at ${venue.trim()}, ${city}`, "Verified EventSphere organizer experience"],
      ageRestriction: "All ages",
      language: "Hindi, Gujarati, English",
      trending: true,
      tiers: [{
        id: `tier-std-${Date.now()}`,
        name: "General Admission",
        description: "Standard event entry pass.",
        price: std,
        available: 200
      }, {
        id: `tier-vip-${Date.now()}`,
        name: "VIP Lounge Pass",
        description: "Priority check-in and front-zone access.",
        price: vip,
        available: 50
      }]
    };
    onPublishEvent(newEvent);
  };
  return <div className="bg-light-surface-container-low min-h-[75vh] py-10 lg:py-14"><div className="max-w-3xl mx-auto px-4 sm:px-6"><div className="flex items-center justify-between gap-4 mb-6"><div><h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">{"Create & Publish an Event"}</h1><p className="font-body text-body-md text-light-on-surface-variant mt-1">{"List your concert, workshop, festival, or conference directly on EventSphere."}</p></div><button type="button" onClick={onCancel} className="font-label text-label-md text-light-on-surface-variant hover:text-deep-navy cursor-pointer shrink-0">{"Cancel"}</button></div><form onSubmit={handleSubmit} className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6 sm:p-8 flex flex-col gap-6"><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div className="sm:col-span-2"><label htmlFor="ev-title" className="block font-label text-label-md text-deep-navy mb-1.5">{"Event Title"}</label><input id="ev-title" type="text" required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Vadodara Monsoon Jazz & Acoustic Night" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="ev-category" className="block font-label text-label-md text-deep-navy mb-1.5">{"Category"}</label><select id="ev-category" value={category} onChange={e => setCategory(e.target.value)} className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple"><option value="Music">{"Music & Concerts"}</option><option value="Festivals">{"Festivals & Garba"}</option><option value="Comedy">{"Comedy & Theatre"}</option><option value="Conferences">{"Tech & Summits"}</option><option value="Food">{"Food & Nightlife"}</option><option value="Arts">{"Arts & Culture"}</option><option value="Sports">{"Sports & Runs"}</option><option value="Workshops">{"Workshops"}</option></select></div><div><label htmlFor="ev-city" className="block font-label text-label-md text-deep-navy mb-1.5">{"City"}</label><select id="ev-city" value={city} onChange={e => setCity(e.target.value)} className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple">{POPULAR_CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div><div><label htmlFor="ev-venue" className="block font-label text-label-md text-deep-navy mb-1.5">{"Venue Name"}</label><input id="ev-venue" type="text" required value={venue} onChange={e => setVenue(e.target.value)} placeholder="e.g. Science City Amphitheatre" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="ev-organizer" className="block font-label text-label-md text-deep-navy mb-1.5">{"Organizer Name"}</label><input id="ev-organizer" type="text" required value={organizerName} onChange={e => setOrganizerName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="ev-date" className="block font-label text-label-md text-deep-navy mb-1.5">{"Date & Start Time"}</label><input id="ev-date" type="text" required value={dateDisplay} onChange={e => setDateDisplay(e.target.value)} placeholder="Sat, 09 Jan • 7:00 PM" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="ev-time" className="block font-label text-label-md text-deep-navy mb-1.5">{"Schedule Window"}</label><input id="ev-time" type="text" value={timeDisplay} onChange={e => setTimeDisplay(e.target.value)} placeholder="7:00 PM – 10:00 PM" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div className="sm:col-span-2"><label htmlFor="ev-address" className="block font-label text-label-md text-deep-navy mb-1.5">{"Full Street Address"}</label><input id="ev-address" type="text" value={fullAddress} onChange={e => setFullAddress(e.target.value)} placeholder="Optional detailed venue directions" className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="ev-std-price" className="block font-label text-label-md text-deep-navy mb-1.5">{"General Pass Price (\u20B9)"}</label><input id="ev-std-price" type="number" min={0} required value={standardPrice} onChange={e => setStandardPrice(e.target.value)} className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy tabular-nums focus:outline-none focus:border-brand-purple" /></div><div><label htmlFor="ev-vip-price" className="block font-label text-label-md text-deep-navy mb-1.5">{"VIP Lounge Price (\u20B9)"}</label><input id="ev-vip-price" type="number" min={0} required value={vipPrice} onChange={e => setVipPrice(e.target.value)} className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy tabular-nums focus:outline-none focus:border-brand-purple" /></div><div className="sm:col-span-2"><label htmlFor="ev-banner" className="block font-label text-label-md text-deep-navy mb-1.5">{"Cover Theme Artwork"}</label><select id="ev-banner" value={bannerUrl} onChange={e => setBannerUrl(e.target.value)} className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple">{BANNER_PRESETS.map(preset => <option key={preset.label} value={preset.url}>{preset.label}</option>)}</select></div><div className="sm:col-span-2"><label htmlFor="ev-desc" className="block font-label text-label-md text-deep-navy mb-1.5">{"Event Description"}</label><textarea id="ev-desc" rows={4} value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the artists, agenda, highlights, and what attendees should expect..." className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-deep-navy focus:outline-none focus:border-brand-purple" /></div></div>{error && <p className="p-3 rounded-md bg-error-soft text-error font-body text-body-sm" role="alert">{error}</p>}<div className="flex flex-col sm:flex-row justify-end gap-3 pt-2 border-t border-light-outline-variant"><button type="button" onClick={onCancel} className="px-5 py-2.5 rounded-md bg-light-surface-container hover:bg-light-surface-container-high font-label text-label-lg text-deep-navy transition-colors cursor-pointer">{"Cancel"}</button><button type="submit" className="inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-brand-purple text-light-on-primary font-label text-label-lg px-6 py-2.5 rounded-md shadow-sm transition-colors cursor-pointer"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">{"publish"}</span><span>{"Publish Event Live"}</span></button></div></form></div></div>;
}
export { CreateEventPage };
