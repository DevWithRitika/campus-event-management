import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function MyRegistrations() {
  const { events, registrations, cancelRegistration } = useEvents();
  const [rollFilter, setRollFilter] = useState("");

  const visibleRegistrations = registrations.filter((reg) =>
    reg.rollNo.toLowerCase().includes(rollFilter.trim().toLowerCase()) ||
    reg.studentName.toLowerCase().includes(rollFilter.trim().toLowerCase())
  );

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h1>My Registrations</h1>
          <p className="subtitle">
            Track your registered events or cancel a registration if plans change.
          </p>
        </div>
        <Link to="/events" className="btn btn-primary">
          + Register More Events
        </Link>
      </div>

      {/* Filter by Student Roll No / Name */}
      <div className="filter-bar" style={{ maxWidth: 420 }}>
        <input
          type="text"
          placeholder="Filter by Student Name or Roll Number..."
          value={rollFilter}
          onChange={(e) => setRollFilter(e.target.value)}
        />
      </div>

      {visibleRegistrations.length === 0 ? (
        <div className="empty-box">
          <p>No registrations found.</p>
          <Link to="/events" className="btn btn-primary" style={{ marginTop: 12 }}>
            Explore Upcoming Events
          </Link>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Reg ID</th>
                <th>Event Title</th>
                <th>Event Date & Venue</th>
                <th>Student Name</th>
                <th>Roll No & Dept</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleRegistrations.map((reg) => {
                const ev = events.find((e) => e.id === reg.eventId);
                return (
                  <tr key={reg.regId}>
                    <td>
                      <strong>{reg.regId}</strong>
                    </td>
                    <td>
                      {ev ? (
                        <Link to={`/events/${ev.id}`} className="text-link">
                          {ev.title}
                        </Link>
                      ) : (
                        reg.eventId
                      )}
                    </td>
                    <td>
                      {ev ? `${ev.date} • ${ev.venue}` : "N/A"}
                    </td>
                    <td>{reg.studentName}</td>
                    <td>
                      {reg.rollNo} ({reg.department})
                    </td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => cancelRegistration(reg.regId)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
