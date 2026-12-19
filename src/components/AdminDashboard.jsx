import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function AdminDashboard() {
  const { events, registrations, deleteEvent } = useEvents();

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteEvent(id);
    }
  };

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="subtitle">
            Create, edit, and delete campus events and monitor registration counts.
          </p>
        </div>
        <Link to="/admin/new" className="btn btn-primary">
          + Add New Event
        </Link>
      </div>

      {/* Admin Metrics */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <h3>{events.length}</h3>
          <p>Total Managed Events</p>
        </div>
        <div className="stat-card">
          <h3>{registrations.length}</h3>
          <p>Total Registrations</p>
        </div>
        <div className="stat-card">
          <h3>{events.reduce((sum, e) => sum + Number(e.seats), 0)}</h3>
          <p>Total Seat Capacity</p>
        </div>
      </div>

      {/* Events Management Table */}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Event Title</th>
              <th>Category</th>
              <th>Date & Time</th>
              <th>Venue</th>
              <th>Registered / Seats</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => {
              const count = registrations.filter((r) => r.eventId === ev.id).length;
              return (
                <tr key={ev.id}>
                  <td>{ev.id}</td>
                  <td>
                    <strong>{ev.title}</strong>
                  </td>
                  <td>
                    <span className="tag">{ev.category}</span>
                  </td>
                  <td>
                    {ev.date} ({ev.time})
                  </td>
                  <td>{ev.venue}</td>
                  <td>
                    {count} / {ev.seats}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                      <Link to={`/admin/edit/${ev.id}`} className="btn btn-secondary">
                        Edit
                      </Link>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(ev.id, ev.title)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
