import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function AllEvents() {
  const { events, registrations } = useEvents();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("date");

  const categories = ["All", "Technical", "Workshop", "Cultural", "Sports", "Seminar"];

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = events.filter((ev) => {
      const matchesSearch =
        ev.title.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.organizer.toLowerCase().includes(q);
      const matchesCategory = category === "All" || ev.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === "title") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }, [events, search, category, sortBy]);

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h1>All Campus Events</h1>
          <p className="subtitle">Browse, search, and filter upcoming university events.</p>
        </div>
        <span className="pill">Showing {filteredEvents.length} events</span>
      </div>

      {/* Search & Filter Bar */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by event name, venue, or organizer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              Category: {cat}
            </option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by: Upcoming Date</option>
          <option value="title">Sort by: Event Title (A-Z)</option>
        </select>
      </div>

      {/* Event Cards */}
      {filteredEvents.length === 0 ? (
        <div className="empty-box">
          <p>No events match your search or filter criteria.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {filteredEvents.map((ev) => {
            const booked = registrations.filter((r) => r.eventId === ev.id).length;
            const remaining = Math.max(0, ev.seats - booked);

            return (
              <div key={ev.id} className="card">
                <div className="card-top">
                  <span className="tag">{ev.category}</span>
                  <span className="seats-badge">{remaining} seats left</span>
                </div>
                <h3>{ev.title}</h3>
                <p className="desc">{ev.description}</p>
                <p className="meta">
                  📅 {ev.date} | ⏰ {ev.time}
                </p>
                <p className="meta">📍 {ev.venue}</p>
                <div style={{ marginTop: "auto", paddingTop: 14 }}>
                  <Link to={`/events/${ev.id}`} className="btn btn-primary btn-full">
                    Event Details & Register
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
