import React, { useState } from "react";

function Navbar({ currentView, user, bookingsCount, onNavigate, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleNav = (view) => {
    setMobileOpen(false);
    onNavigate(view);
  };
  const navLinkClass = (active) => `whitespace-nowrap font-label text-label-lg transition-colors ${active ? "text-light-primary" : "text-light-on-surface-variant hover:text-deep-navy"}`;
  const roleView = user?.role === "admin" ? "admin" : "create-event";
  const roleLabel = user?.role === "admin" ? "Admin Panel" : "Create Event";
  const roleIcon = user?.role === "admin" ? "admin_panel_settings" : "add_circle";

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4 lg:gap-8">
          <button type="button" onClick={() => handleNav("home")} className="flex shrink-0 cursor-pointer items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple" aria-label="EventSphere home">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-light-primary shadow-sm">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="#FFFFFF" strokeWidth="2.2" /><path d="M12 3C14.5 6 15.8 9 15.8 12C15.8 15 14.5 18 12 21" stroke="#FF6B6B" strokeWidth="2.2" strokeLinecap="round" /><path d="M3.5 12H20.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" /></svg>
            </span>
            <span className="whitespace-nowrap font-headline text-title-lg tracking-tight text-deep-navy">EventSphere</span>
          </button>
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex lg:gap-8">
            <button type="button" onClick={() => handleNav("home")} className={`${navLinkClass(currentView === "home")} cursor-pointer`}>Home</button>
            <button type="button" onClick={() => handleNav("explore")} className={`${navLinkClass(currentView === "explore")} cursor-pointer`}>Explore Events</button>
            <button type="button" onClick={() => handleNav("categories")} className={`${navLinkClass(currentView === "categories")} cursor-pointer`}>Categories</button>
            {user?.role !== "admin" && <button type="button" onClick={() => handleNav("bookings")} className={`${navLinkClass(currentView === "bookings")} cursor-pointer`}>My Bookings{bookingsCount > 0 ? ` (${bookingsCount})` : ""}</button>}
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <button type="button" onClick={() => handleNav(user.role === "admin" ? "admin" : user.role === "organizer" ? "create-event" : "bookings")} className="inline-flex max-w-40 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-label text-label-md text-deep-navy hover:text-light-primary">
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">account_circle</span>
                  <span className="truncate">{user.name.split(" ")[0]}</span>
                </button>
                <button type="button" onClick={() => handleNav(roleView)} className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 font-label text-label-md text-light-primary hover:bg-brand-purple-soft">{roleLabel}</button>
                <button type="button" onClick={onLogout} aria-label="Sign out" title="Sign out" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-deep-navy"><span className="material-symbols-outlined text-title-md" aria-hidden="true">logout</span></button>
              </div>
            ) : <button type="button" onClick={() => handleNav("auth")} className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-md px-4 py-2.5 font-label text-label-lg text-deep-navy transition-colors hover:text-light-primary sm:inline-flex">Login</button>}
            <button type="button" onClick={() => handleNav(user?.role === "admin" ? "admin" : "create-event")} className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-light-primary px-3 py-2.5 font-label text-label-md text-light-on-primary shadow-sm transition-colors hover:bg-brand-purple sm:px-5 sm:text-label-lg">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{roleIcon}</span><span className="hidden sm:inline">{roleLabel}</span>
            </button>
            <button type="button" onClick={() => setMobileOpen((open) => !open)} aria-label="Toggle navigation menu" aria-expanded={mobileOpen} className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-light-outline-variant text-deep-navy hover:bg-light-surface-container-low md:hidden"><span className="material-symbols-outlined" aria-hidden="true">{mobileOpen ? "close" : "menu"}</span></button>
          </div>
        </div>
        {mobileOpen && (
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2 border-t border-light-outline-variant pb-4 pt-3 md:hidden">
            {[ ["home", "Home"], ["explore", "Explore Events"], ["categories", "Categories"], ...(user?.role === "admin" ? [["admin", "Admin Panel"]] : [["bookings", `My Bookings${bookingsCount ? ` (${bookingsCount})` : ""}`]]) ].map(([view, label]) => <button key={view} type="button" onClick={() => handleNav(view)} className={`cursor-pointer rounded-md px-3 py-2.5 text-left font-label text-label-lg ${currentView === view ? "bg-brand-purple-soft text-light-primary" : "text-light-on-surface-variant hover:bg-light-surface-container-low"}`}>{label}</button>)}
            {user ? <><button type="button" onClick={() => handleNav(roleView)} className="rounded-md px-3 py-2.5 text-left font-label text-label-lg text-light-primary hover:bg-brand-purple-soft">{roleLabel}</button><button type="button" onClick={() => { setMobileOpen(false); onLogout(); }} className="cursor-pointer rounded-md px-3 py-2.5 text-left font-label text-label-lg text-coral-dark hover:bg-coral-soft">Sign out ({user.name})</button></> : <button type="button" onClick={() => handleNav("auth")} className="cursor-pointer rounded-md px-3 py-2.5 text-left font-label text-label-lg text-deep-navy hover:bg-light-surface-container-low">Login</button>}
          </nav>
        )}
      </div>
    </header>
  );
}

export { Navbar };
