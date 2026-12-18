import React, { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { InfoModal } from "./components/common/InfoModal";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { INITIAL_EVENTS, SAMPLE_INITIAL_BOOKING } from "./data/eventsData";
import { loadClientState, saveClientState } from "./services/clientStorage";
import { RoleRoute } from "./routes/RoleRoute";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { CreateEventPage } from "./pages/organizer/CreateEventPage";
import { AuthPage } from "./pages/user/AuthPage";
import { BookingPage } from "./pages/user/BookingPage";
import { DashboardPage } from "./pages/user/DashboardPage";
import { EventDetailsPage } from "./pages/user/EventDetailsPage";
import { ExplorePage } from "./pages/user/ExplorePage";
import { HomePage } from "./pages/user/HomePage";

function roleHome(role) {
  if (role === "organizer") return "/organizer/events/new";
  if (role === "admin") return "/admin";
  return "/bookings";
}

function EventDetailsRoute(props) {
  const { eventId } = useParams();
  const event = props.events.find((item) => item.id === eventId) || props.events[0];
  return <EventDetailsPage {...props} event={event} />;
}

function EventBookingRoute(props) {
  const { eventId } = useParams();
  const event = props.events.find((item) => item.id === eventId) || props.events[0];
  return <BookingPage {...props} event={event} />;
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [events, setEvents] = useState(() => loadClientState("eventsphere_events", INITIAL_EVENTS));
  const [selectedEventId, setSelectedEventId] = useState(INITIAL_EVENTS[0].id);
  const [wishlistIds, setWishlistIds] = useState(() => loadClientState("eventsphere_wishlist", ["zakir-khan-tathastu"]));
  const [followedOrganizerIds, setFollowedOrganizerIds] = useState(() => loadClientState("eventsphere_followed_organizers", []));
  const [bookings, setBookings] = useState(() => loadClientState("eventsphere_bookings", [SAMPLE_INITIAL_BOOKING]));
  const [user, setUser] = useState(() => loadClientState("eventsphere_user", null));
  const [filters, setFilters] = useState({ query: "", city: "", category: "", date: "" });
  const [infoTopic, setInfoTopic] = useState(null);

  useEffect(() => {
    try {
      saveClientState("eventsphere_events", events);
      saveClientState("eventsphere_wishlist", wishlistIds);
      saveClientState("eventsphere_followed_organizers", followedOrganizerIds);
      saveClientState("eventsphere_bookings", bookings);
      saveClientState("eventsphere_user", user);
    } catch {
      // Storage can be unavailable in private browsing; the app still works for this session.
    }
  }, [events, wishlistIds, followedOrganizerIds, bookings, user]);

  const view = useMemo(() => {
    const path = location.pathname;
    if (path === "/") return "home";
    if (path === "/explore") return "explore";
    if (path === "/categories") return "categories";
    if (path.endsWith("/booking")) return "booking";
    if (path === "/bookings") return "bookings";
    if (path === "/login") return "auth";
    if (path === "/organizer/events/new") return "create-event";
    if (path === "/admin") return "admin";
    if (path.startsWith("/events/")) return "details";
    return "home";
  }, [location.pathname]);

  const navigateTo = (nextView) => {
    const destinations = {
      home: "/", explore: "/explore", categories: "/categories",
      details: `/events/${selectedEventId}`, booking: `/events/${selectedEventId}/booking`,
      bookings: "/bookings", auth: "/login", "create-event": "/organizer/events/new", admin: "/admin",
    };
    navigate(destinations[nextView] || "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleToggleWishlist = (eventId) => setWishlistIds((previous) => previous.includes(eventId) ? previous.filter((id) => id !== eventId) : [...previous, eventId]);
  const handleToggleFollow = (organizerId) => setFollowedOrganizerIds((previous) => previous.includes(organizerId) ? previous.filter((id) => id !== organizerId) : [...previous, organizerId]);
  const handleSelectEvent = (eventId) => {
    setSelectedEventId(eventId);
    navigate(`/events/${eventId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleBookNow = (eventId) => {
    setSelectedEventId(eventId);
    navigate(`/events/${eventId}/booking`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleSearchSubmit = (nextFilters) => {
    setFilters(nextFilters);
    navigateTo("explore");
  };
  const handleSelectCategory = (category) => {
    setFilters({ query: "", city: "", category, date: "" });
    navigateTo("categories");
  };
  const handleSelectCity = (city) => {
    setFilters({ query: "", city, category: "", date: "" });
    navigateTo("explore");
  };
  const handleConfirmBooking = (booking) => setBookings((previous) => [booking, ...previous]);
  const handleCancelBooking = (bookingId) => setBookings((previous) => previous.map((booking) => booking.id === bookingId ? { ...booking, status: "Cancelled" } : booking));
  const handlePublishEvent = (newEvent) => {
    setEvents((previous) => [newEvent, ...previous]);
    setSelectedEventId(newEvent.id);
    navigate(`/events/${newEvent.id}`);
  };
  const handleLogin = (session) => {
    setUser(session);
    navigate(roleHome(session.role));
  };
  const handleLogout = () => {
    setUser(null);
    navigateTo("home");
  };
  const confirmedBookingsCount = bookings.filter((booking) => booking.status === "Confirmed").length;
  const pageProps = {
    events, wishlistIds, followedOrganizerIds, onToggleWishlist: handleToggleWishlist,
    onToggleFollow: handleToggleFollow, onSelectEvent: handleSelectEvent,
    onBookNow: handleBookNow, onSearchSubmit: handleSearchSubmit,
    onSelectCategory: handleSelectCategory, onSelectCity: handleSelectCity,
    onNavigate: (viewName) => {
      if (viewName === "explore") setFilters({ query: "", city: "", category: "", date: "" });
      navigateTo(viewName);
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar currentView={view} user={user} bookingsCount={confirmedBookingsCount} onNavigate={pageProps.onNavigate} onLogout={handleLogout} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage {...pageProps} />} />
          <Route path="/explore" element={<ExplorePage mode="explore" events={events} filters={filters} wishlistIds={wishlistIds} onFiltersChange={setFilters} onToggleWishlist={handleToggleWishlist} onSelectEvent={handleSelectEvent} onBookNow={handleBookNow} />} />
          <Route path="/categories" element={<ExplorePage mode="categories" events={events} filters={filters} wishlistIds={wishlistIds} onFiltersChange={setFilters} onToggleWishlist={handleToggleWishlist} onSelectEvent={handleSelectEvent} onBookNow={handleBookNow} />} />
          <Route path="/events/:eventId" element={<EventDetailsRoute {...pageProps} onBack={() => navigateTo("explore")} />} />
          <Route path="/events/:eventId/booking" element={<EventBookingRoute events={events} user={user} onBack={() => navigateTo("details")} onConfirmBooking={handleConfirmBooking} onViewBookings={() => navigateTo("bookings")} />} />
          <Route path="/bookings" element={<DashboardPage user={user} bookings={bookings} events={events} wishlistIds={wishlistIds} followedOrganizerIds={followedOrganizerIds} onCancelBooking={handleCancelBooking} onToggleWishlist={handleToggleWishlist} onToggleFollow={handleToggleFollow} onSelectEvent={handleSelectEvent} onBookNow={handleBookNow} onNavigate={navigateTo} />} />
          <Route path="/login" element={<AuthPage onLogin={handleLogin} onCancel={() => navigateTo("home")} />} />
          <Route path="/organizer/events/new" element={<RoleRoute user={user} role="organizer"><CreateEventPage user={user} onPublishEvent={handlePublishEvent} onCancel={() => navigateTo("home")} /></RoleRoute>} />
          <Route path="/admin" element={<RoleRoute user={user} role="admin"><AdminDashboardPage events={events} bookings={bookings} /></RoleRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer onNavigate={navigateTo} onOpenInfo={setInfoTopic} />
      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}

export default App;
