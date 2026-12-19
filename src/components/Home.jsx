import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function Home() {
  const { events, registrations } = useEvents();
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="page">
      {/* Hero Banner */}
      <section className="hero">
        <span className="badge">Techno India University • Dept. of Computer Application</span>
        <h1>Campus Event Management System</h1>
        <p>
          Discover upcoming hackathons, workshops, cultural fests, and sports tournaments.
          Register seamlessly and track your participation in real time.
        </p>
        <div className="hero-actions">
          <Link to="/events" className="btn btn-primary">
            Explore All Events
          </Link>
          <Link to="/student" className="btn btn-secondary">
            Student Dashboard
          </Link>
          <Link to="/admin" className="btn btn-outline">
            Admin Portal
          </Link>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats-grid">
        <div className="stat-card">
          <h3>{events.length}</h3>
          <p>Upcoming Events</p>
        </div>
        <div className="stat-card">
          <h3>{registrations.length}</h3>
          <p>Student Registrations</p>
        </div>
        <div className="stat-card">
          <h3>{new Set(events.map((e) => e.category)).size}</h3>
          <p>Active Categories</p>
        </div>
      </section>

      {/* Featured Upcoming Events */}
      <section style={{ marginTop: 32 }}>
        <div className="section-header">
          <h2>Featured Upcoming Events</h2>
          <Link to="/events" className="text-link">
            View all →
          </Link>
        </div>

        <div className="cards-grid">
          {featuredEvents.map((ev) => (
            <div key={ev.id} className="card">
              <span className="tag">{ev.category}</span>
              <h3>{ev.title}</h3>
              <p className="meta">
                📅 {ev.date} • ⏰ {ev.time}
              </p>
              <p className="meta">📍 {ev.venue}</p>
              <div style={{ marginTop: "auto", paddingTop: 14 }}>
                <Link to={`/events/${ev.id}`} className="btn btn-primary btn-full">
                  View Details & Register
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
