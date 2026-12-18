import React from "react";
import { useMemo, useState } from "react";
import { CATEGORIES, POPULAR_CITIES } from "../../data/eventsData";
import { EventCard } from "../../components/events/EventCard";
function ExplorePage({
  mode,
  events,
  filters,
  wishlistIds,
  onFiltersChange,
  onToggleWishlist,
  onSelectEvent,
  onBookNow
}) {
  const [sortBy, setSortBy] = useState("featured");
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const filteredEvents = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = events.filter(ev => {
      if (wishlistOnly && !wishlistIds.includes(ev.id)) return false;
      if (filters.city && ev.city !== filters.city) return false;
      if (filters.category && ev.category !== filters.category) return false;
      if (filters.date && ev.dateBucket !== filters.date) return false;
      if (q) {
        const haystack = `${ev.title} ${ev.venue} ${ev.city} ${ev.category} ${ev.organizerName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    if (sortBy === "price-low") {
      return [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    }
    if (sortBy === "price-high") {
      return [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    }
    if (sortBy === "date") {
      return [...list].sort((a, b) => a.isoDate.localeCompare(b.isoDate));
    }
    return list;
  }, [events, filters, wishlistOnly, wishlistIds, sortBy]);
  const hasActiveFilters = Boolean(filters.query || filters.city || filters.category || filters.date || wishlistOnly);
  const clearFilters = () => {
    setWishlistOnly(false);
    onFiltersChange({
      query: "",
      city: "",
      category: "",
      date: ""
    });
  };
  return <div className="bg-light-surface min-h-[75vh]"><section className="bg-light-surface-container-low border-b border-light-outline-variant py-10 lg:py-12"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex flex-col md:flex-row md:items-end justify-between gap-6"><div><h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">{mode === "categories" ? filters.category ? `${filters.category} Events` : "Browse by Category" : filters.city ? `Events in ${filters.city}` : "Explore Events Across Gujarat"}</h1><p className="font-body text-body-md text-light-on-surface-variant mt-2 max-w-2xl text-pretty">{"Filter live concerts, Garba nights, stand-up shows, workshops, and tech conferences by city, category, and date."}</p></div><div className="font-label text-label-md text-light-on-surface-variant tabular-nums shrink-0">{"Showing "}{filteredEvents.length}{" of "}{events.length}{" events"}</div></div><div className="mt-7 flex items-center gap-2 overflow-x-auto pb-1"><button type="button" onClick={() => onFiltersChange({
            ...filters,
            category: ""
          })} className={`px-4 py-2 rounded-md font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${filters.category === "" ? "bg-light-primary text-light-on-primary shadow-sm" : "bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:text-deep-navy"}`}>{"All Categories"}</button>{CATEGORIES.map(cat => <button key={cat.id} type="button" onClick={() => onFiltersChange({
            ...filters,
            category: filters.category === cat.id ? "" : cat.id
          })} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${filters.category === cat.id ? "bg-light-primary text-light-on-primary shadow-sm" : "bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:text-deep-navy"}`}><span className="material-symbols-outlined text-title-md" aria-hidden="true">{cat.icon}</span><span>{cat.name}</span></button>)}</div><div className="mt-4 bg-light-surface rounded-xl p-3 border border-light-outline-variant shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center"><div className="lg:col-span-4 flex items-center gap-2.5 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"search"}</span><input type="search" value={filters.query} onChange={e => onFiltersChange({
              ...filters,
              query: e.target.value
            })} aria-label="Search event title, venue, or organizer" placeholder="Search title, venue, organizer..." className="w-full border-0 bg-transparent p-0 font-body text-body-md text-deep-navy placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0" /></div><div className="lg:col-span-2 flex items-center gap-2 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"location_on"}</span><select value={filters.city} onChange={e => onFiltersChange({
              ...filters,
              city: e.target.value
            })} aria-label="Filter by city" className="w-full border-0 bg-transparent p-0 font-body text-body-md text-deep-navy focus:outline-none focus:ring-0 cursor-pointer"><option value="">{"All Cities"}</option>{POPULAR_CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div><div className="lg:col-span-2 flex items-center gap-2 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"calendar_today"}</span><select value={filters.date} onChange={e => onFiltersChange({
              ...filters,
              date: e.target.value
            })} aria-label="Filter by date" className="w-full border-0 bg-transparent p-0 font-body text-body-md text-deep-navy focus:outline-none focus:ring-0 cursor-pointer"><option value="">{"Any Date"}</option><option value="today">{"Today"}</option><option value="weekend">{"This Weekend"}</option><option value="month">{"This Month"}</option></select></div><div className="lg:col-span-2 flex items-center gap-2 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"sort"}</span><select value={sortBy} onChange={e => setSortBy(e.target.value)} aria-label="Sort events" className="w-full border-0 bg-transparent p-0 font-body text-body-md text-deep-navy focus:outline-none focus:ring-0 cursor-pointer"><option value="featured">{"Recommended"}</option><option value="date">{"Soonest First"}</option><option value="price-low">{"Price: Low to High"}</option><option value="price-high">{"Price: High to Low"}</option></select></div><div className="lg:col-span-2 flex items-center gap-2"><button type="button" onClick={() => setWishlistOnly(prev => !prev)} aria-pressed={wishlistOnly} className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md font-label text-label-md border transition-colors whitespace-nowrap cursor-pointer ${wishlistOnly ? "bg-coral-soft text-coral-dark border-coral/30" : "bg-light-surface text-deep-navy border-light-outline-variant hover:bg-light-surface-container-low"}`}><span className="material-symbols-outlined text-title-md" style={{
                fontVariationSettings: wishlistOnly ? "'FILL' 1" : "'FILL' 0"
              }} aria-hidden="true">{"favorite"}</span><span>{"Saved"}</span></button>{hasActiveFilters && <button type="button" onClick={clearFilters} className="px-3 py-2.5 rounded-md font-label text-label-md text-light-primary hover:bg-brand-purple-soft transition-colors whitespace-nowrap cursor-pointer">{"Reset"}</button>}</div></div></div></section><section className="py-12 lg:py-16"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{filteredEvents.length === 0 ? <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-12 text-center max-w-xl mx-auto"><span className="material-symbols-outlined text-4xl text-light-primary mb-3" aria-hidden="true">{"event_busy"}</span><h2 className="font-headline text-headline-md text-deep-navy">{"No matching events found"}</h2><p className="font-body text-body-md text-light-on-surface-variant mt-2 mb-6">{"Try clearing one of your city, category, or date filters to discover more live events across Gujarat."}</p><button type="button" onClick={clearFilters} className="inline-flex items-center justify-center bg-light-primary hover:bg-brand-purple text-light-on-primary font-label text-label-lg px-5 py-2.5 rounded-md transition-colors cursor-pointer">{"Show All Events"}</button></div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">{filteredEvents.map(event => <EventCard key={event.id} event={event} isWishlisted={wishlistIds.includes(event.id)} onToggleWishlist={onToggleWishlist} onSelectEvent={onSelectEvent} onBookNow={onBookNow} />)}</div>}</div></section></div>;
}
export { ExplorePage };
