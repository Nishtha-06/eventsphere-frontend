import React from "react";
import { useEffect, useState } from "react";
import { CATEGORIES, FEATURED_ORGANIZERS, HERO_SLIDES, POPULAR_CITIES } from "../../data/eventsData";
import concertSlider1 from "../../assets/images/consert-slider1.webp";
import garbaSlider2 from "../../assets/images/garba-slider2.png";
import classicalSlider3 from "../../assets/images/classical-slider3.png";
import aiSummitSlider4 from "../../assets/images/AI-Summit-slider4.png";
import suratCity from "../../assets/images/surat.jpg";
import ahmedabadCity from "../../assets/images/ahemdabad.jpg";
import vadodaraCity from "../../assets/images/vadodara.jpg";
import rajkotCity from "../../assets/images/rajkot.jpg";
import gandhinagarCity from "../../assets/images/gandhinagar.jpg";

const HOME_SLIDER_IMAGES = [concertSlider1, garbaSlider2, classicalSlider3, aiSummitSlider4];
const HOME_HERO_SLIDES = HERO_SLIDES.map((slide, index) => ({ ...slide, imageUrl: HOME_SLIDER_IMAGES[index] }));
const CITY_IMAGES = {
  Surat: suratCity,
  Ahmedabad: ahmedabadCity,
  Vadodara: vadodaraCity,
  Rajkot: rajkotCity,
  Gandhinagar: gandhinagarCity,
};
import { EventCard } from "../../components/events/EventCard";
import { SafeImage } from "../../components/common/SafeImage";
function HomePage({
  events,
  wishlistIds,
  followedOrganizerIds,
  onToggleWishlist,
  onToggleFollow,
  onSelectEvent,
  onBookNow,
  onSearchSubmit,
  onSelectCategory,
  onSelectCity,
  onNavigate
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HOME_HERO_SLIDES.length);
    }, 6e3);
    return () => window.clearInterval(timer);
  }, []);
  const trendingEvents = events.filter(ev => ev.trending).slice(0, 4);
  const displayTrending = trendingEvents.length >= 4 ? trendingEvents : events.slice(0, 4);
  const handleSearch = e => {
    e.preventDefault();
    onSearchSubmit({
      query,
      city,
      category,
      date
    });
  };
  const activeSlide = HOME_HERO_SLIDES[currentSlide];
  const getCategoryToneClasses = tone => {
    if (tone === "coral") {
      return "bg-coral-soft text-coral-dark group-hover:bg-coral group-hover:text-pure-white";
    }
    if (tone === "navy") {
      return "bg-light-surface-container text-deep-navy group-hover:bg-deep-navy group-hover:text-pure-white";
    }
    return "bg-brand-purple-soft text-light-primary group-hover:bg-light-primary group-hover:text-light-on-primary";
  };
  const getOrganizerAvatarClasses = tone => {
    if (tone === "coral") return "bg-coral-soft text-coral-dark";
    if (tone === "neutral") return "bg-light-surface-container text-deep-navy";
    return "bg-brand-purple-tint text-light-on-primary-container";
  };
  const formatFollowers = (baseCount, isFollowed) => {
    const total = baseCount + (isFollowed ? 1 : 0);
    if (total >= 1e3) {
      return `${(total / 1e3).toFixed(1)}K Followers`;
    }
    return `${total} Followers`;
  };
  return <div><section className="relative bg-deep-navy"><div aria-label="Featured Indian events" aria-roledescription="carousel" className="relative w-full min-h-[540px] lg:min-h-[600px] overflow-hidden flex items-center"><div aria-live="polite" className="absolute inset-0 w-full h-full">{HOME_HERO_SLIDES.map((slide, idx) => <div key={slide.id} role="group" aria-roledescription="slide" aria-label={`${idx + 1} of ${HOME_HERO_SLIDES.length}`} className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${idx === currentSlide ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}><SafeImage src={slide.imageUrl} alt={slide.imageAlt} fallbackLabel={slide.headline} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/70 to-deep-navy/40" /></div>)}</div><div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20"><div className="max-w-3xl mb-10"><span className="inline-flex items-center gap-2 bg-coral-soft text-coral-dark font-label text-label-md px-3.5 py-1.5 rounded-full mb-5 shadow-sm"><span className="material-symbols-outlined text-title-md" aria-hidden="true">{"local_fire_department"}</span><span>{activeSlide.tag}</span></span><h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance mb-4">{activeSlide.headline}</h1><p className="font-body text-body-lg text-pure-white/90 text-pretty max-w-2xl">{activeSlide.subtitle}</p></div><form onSubmit={handleSearch} role="search" className="bg-light-surface rounded-xl p-3 shadow-2xl border border-light-outline-variant grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 items-center"><div className="lg:col-span-4 flex items-center gap-3 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"search"}</span><div className="w-full"><label htmlFor="search-event-name" className="block font-label text-label-sm text-light-on-surface-variant">{"Event Name"}</label><input id="search-event-name" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Concerts, comedy, Garba..." className="w-full border-0 bg-transparent p-0 font-body text-body-md text-deep-navy placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0" /></div></div><div className="lg:col-span-3 flex items-center gap-3 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"location_on"}</span><div className="w-full"><label htmlFor="search-city" className="block font-label text-label-sm text-light-on-surface-variant">{"City"}</label><select id="search-city" value={city} onChange={e => setCity(e.target.value)} className="w-full border-0 bg-transparent p-0 pr-6 font-body text-body-md text-deep-navy focus:outline-none focus:ring-0 cursor-pointer"><option value="">{"All Cities"}</option><option value="Surat">{"Surat"}</option><option value="Ahmedabad">{"Ahmedabad"}</option><option value="Vadodara">{"Vadodara"}</option><option value="Rajkot">{"Rajkot"}</option><option value="Gandhinagar">{"Gandhinagar"}</option></select></div></div><div className="lg:col-span-2 flex items-center gap-2.5 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"category"}</span><div className="w-full"><label htmlFor="search-category" className="block font-label text-label-sm text-light-on-surface-variant">{"Category"}</label><select id="search-category" value={category} onChange={e => setCategory(e.target.value)} className="w-full border-0 bg-transparent p-0 pr-6 font-body text-body-md text-deep-navy focus:outline-none focus:ring-0 cursor-pointer"><option value="">{"All"}</option><option value="Music">{"Music"}</option><option value="Festivals">{"Festivals"}</option><option value="Comedy">{"Comedy"}</option><option value="Conferences">{"Conferences"}</option><option value="Food">{"Food"}</option><option value="Arts">{"Arts"}</option><option value="Sports">{"Sports"}</option><option value="Workshops">{"Workshops"}</option></select></div></div><div className="lg:col-span-2 flex items-center gap-2.5 px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant"><span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">{"calendar_today"}</span><div className="w-full"><label htmlFor="search-date" className="block font-label text-label-sm text-light-on-surface-variant">{"Date"}</label><select id="search-date" value={date} onChange={e => setDate(e.target.value)} className="w-full border-0 bg-transparent p-0 pr-6 font-body text-body-md text-deep-navy focus:outline-none focus:ring-0 cursor-pointer"><option value="">{"Any Date"}</option><option value="today">{"Today"}</option><option value="weekend">{"This Weekend"}</option><option value="month">{"This Month"}</option></select></div></div><div className="lg:col-span-1 flex"><button type="submit" aria-label="Search events" className="w-full inline-flex items-center justify-center gap-1.5 bg-light-primary hover:bg-brand-purple text-light-on-primary font-label text-label-lg px-4 py-3.5 rounded-lg shadow-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple cursor-pointer"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">{"search"}</span><span className="lg:hidden">{"Search"}</span></button></div></form><div className="flex items-center justify-between gap-4 mt-8"><div role="group" aria-label="Slide controls" className="flex items-center gap-2">{HOME_HERO_SLIDES.map((slide, idx) => <button key={slide.id} type="button" onClick={() => setCurrentSlide(idx)} aria-label={`Slide ${idx + 1}`} aria-current={idx === currentSlide ? "true" : "false"} className={`h-2 rounded-full transition-all duration-150 cursor-pointer ${idx === currentSlide ? "w-8 bg-pure-white" : "w-2.5 bg-pure-white/40 hover:bg-pure-white/70"}`} />)}</div><div className="flex items-center gap-2"><button type="button" onClick={() => setCurrentSlide(prev => (prev - 1 + HOME_HERO_SLIDES.length) % HOME_HERO_SLIDES.length)} aria-label="Previous slide" className="w-10 h-10 rounded-full bg-deep-navy/70 hover:bg-deep-navy text-pure-white border border-pure-white/25 flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-pure-white cursor-pointer"><span className="material-symbols-outlined" aria-hidden="true">{"chevron_left"}</span></button><button type="button" onClick={() => setCurrentSlide(prev => (prev + 1) % HOME_HERO_SLIDES.length)} aria-label="Next slide" className="w-10 h-10 rounded-full bg-deep-navy/70 hover:bg-deep-navy text-pure-white border border-pure-white/25 flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-pure-white cursor-pointer"><span className="material-symbols-outlined" aria-hidden="true">{"chevron_right"}</span></button></div></div></div></div></section><section id="trending-events" className="py-16 lg:py-20 bg-light-surface"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"><div><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">{"Trending Events"}</h2><p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">{"Handpicked concerts, comedy specials, and festivals filling up fast this week."}</p></div><button type="button" onClick={() => onNavigate("explore")} className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-brand-purple transition-colors duration-150 shrink-0 cursor-pointer"><span>{"View All Events"}</span><span className="material-symbols-outlined text-title-lg" aria-hidden="true">{"arrow_forward"}</span></button></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">{displayTrending.map(event => <EventCard key={event.id} event={event} isWishlisted={wishlistIds.includes(event.id)} onToggleWishlist={onToggleWishlist} onSelectEvent={onSelectEvent} onBookNow={onBookNow} />)}</div></div></section><section id="browse-categories" className="py-16 lg:py-20 bg-light-surface-container-low border-y border-light-outline-variant"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"><div><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">{"Browse Categories"}</h2><p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">{"Jump straight into the experiences you love, from indie gigs to heritage Garba nights."}</p></div></div><div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-stretch">{CATEGORIES.map(cat => <button key={cat.id} type="button" onClick={() => onSelectCategory(cat.id)} className="h-full text-left group bg-light-surface rounded-lg border border-light-outline-variant p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm hover:shadow-md hover:border-brand-purple transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple cursor-pointer"><div className={`w-12 h-12 rounded-md flex items-center justify-center shrink-0 transition-colors duration-150 ${getCategoryToneClasses(cat.tone)}`}><span className="material-symbols-outlined text-headline-md" aria-hidden="true">{cat.icon}</span></div><div><h3 className="font-title text-title-md text-deep-navy">{cat.name}</h3><p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{cat.count}{" Events"}</p></div></button>)}</div></div></section><section id="popular-cities" className="py-16 lg:py-20 bg-light-surface"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"><div><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">{"Popular Cities"}</h2><p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">{"Explore what is happening across Gujarat's most vibrant cultural and commercial hubs."}</p></div></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">{POPULAR_CITIES.map(cityItem => <button key={cityItem.id} type="button" onClick={() => onSelectCity(cityItem.id)} className="group relative aspect-[3/4] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple text-left cursor-pointer"><SafeImage src={CITY_IMAGES[cityItem.id]} alt={cityItem.imageAlt} fallbackLabel={cityItem.name} fallbackIcon="location_city" className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/30 to-transparent" /><div className="absolute bottom-0 inset-x-0 p-5"><h3 className="font-headline text-title-lg text-pure-white">{cityItem.name}</h3><p className="font-label text-label-md text-pure-white/85 mt-0.5 tabular-nums">{cityItem.eventCountLabel}</p></div></button>)}</div></div></section><section id="featured-organizers" className="py-16 lg:py-20 bg-light-surface-container-low border-t border-light-outline-variant"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"><div><h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">{"Featured Organizers"}</h2><p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">{"Follow trusted collectives and event curators bringing unforgettable experiences to your city."}</p></div></div><div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">{FEATURED_ORGANIZERS.map(org => {
            const isFollowed = followedOrganizerIds.includes(org.id);
            return <article key={org.id} className="h-full bg-light-surface rounded-lg border border-light-outline-variant shadow-sm p-6 flex flex-col gap-4"><header className="flex items-center gap-4"><div className={`w-14 h-14 rounded-full flex items-center justify-center font-headline text-title-lg shrink-0 ${getOrganizerAvatarClasses(org.avatarTone)}`}>{org.initials}</div><div><div className="flex items-center gap-1.5"><h3 className="font-title text-title-md text-deep-navy">{org.name}</h3>{org.verified && <span className="material-symbols-outlined text-title-md text-light-primary" style={{
                      fontVariationSettings: "'FILL' 1"
                    }} aria-label="Verified organizer">{"verified"}</span>}</div><p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{org.upcomingCount}{" Upcoming Events \u2022 "}{org.city}</p></div></header><p className="font-body text-body-md text-light-on-surface-variant text-pretty">{org.description}</p><footer className="pt-3 mt-auto flex items-center justify-between border-t border-light-outline-variant"><span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">{formatFollowers(org.followersCount, isFollowed)}</span><button type="button" onClick={() => onToggleFollow(org.id)} aria-pressed={isFollowed} className={`font-label text-label-md px-4 py-2 rounded-md transition-colors duration-150 cursor-pointer ${isFollowed ? "bg-light-surface-container text-deep-navy hover:bg-light-surface-container-high" : "bg-light-primary hover:bg-brand-purple text-light-on-primary"}`}>{isFollowed ? "Following" : "Follow"}</button></footer></article>;
          })}</div></div></section></div>;
}
export { HomePage };

