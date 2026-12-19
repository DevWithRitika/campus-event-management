import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function StudentDashboard() {
  const { events, registrations } = useEvents();

  const registeredEventIds = new Set(registrations.map((r) => r.eventId));
  const recommendedEvents = events.filter((e) => !registeredEventIds.has(e.id));

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h1>Student Dashboard</h1>
          <p className="subtitle">
            Overview of your campus event activity and recommended events.
          </p>
        </div>
        <Link to="/my-registrations" className="btn btn-primary">
          My Registrations ({registrations.length})
        </Link>
      </div>

      {/* Student Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{registrations.length}</h3>
          <p>Events Registered</p>
        </div>
        <div className="stat-card">
          <h3>{events.length}</h3>
          <p>Total Available Events</p>
        </div>
        <div className="stat-card">
          <h3>{recommendedEvents.length}</h3>
          <p>New Events to Explore</p>
        </div>
      </div>

      {/* Recent Registrations Preview */}
      <section style={{ marginTop: 28 }}>
        <div className="section-header">
          <h2>Recent Registrations</h2>
          <Link to="/my-registrations" className="text-link">
            Manage all →
          </Link>
        </div>

        {registrations.length === 0 ? (
          <div className="empty-box">
            <p>You have not registered for any events yet.</p>
            <Link to="/events" className="btn btn-primary" style={{ marginTop: 10 }}>
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Reg ID</th>
                  <th>Event</th>
                  <th>Student</th>
                  <th>Roll No</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {registrations.slice(0, 5).map((reg) => {
                  const ev = events.find((e) => e.id === reg.eventId);
                  return (
                    <tr key={reg.regId}>
                      <td>{reg.regId}</td>
                      <td>{ev ? ev.title : reg.eventId}</td>
                      <td>{reg.studentName}</td>
                      <td>{reg.rollNo}</td>
                      <td>{ev ? ev.date : reg.registeredAt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Recommended Events */}
      {recommendedEvents.length > 0 && (
        <section style={{ marginTop: 28 }}>
          <h2>Recommended for You</h2>
          <div className="cards-grid" style={{ marginTop: 14 }}>
            {recommendedEvents.slice(0, 3).map((ev) => (
              <div key={ev.id} className="card">
                <span className="tag">{ev.category}</span>
                <h3>{ev.title}</h3>
                <p className="meta">
                  📅 {ev.date} • 📍 {ev.venue}
                </p>
                <div style={{ marginTop: "auto", paddingTop: 12 }}>
                  <Link to={`/events/${ev.id}`} className="btn btn-secondary btn-full">
                    Register Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
