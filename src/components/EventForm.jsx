import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function EventForm() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { events, addEvent, updateEvent } = useEvents();

  const isEditMode = Boolean(eventId);
  const existingEvent = isEditMode ? events.find((e) => e.id === eventId) : null;

  const [formData, setFormData] = useState({
    title: "",
    category: "Technical",
    date: "",
    time: "10:00 AM",
    venue: "",
    organizer: "Dept. of Computer Application",
    seats: 100,
    description: "",
  });

  useEffect(() => {
    if (existingEvent) {
      setFormData({
        title: existingEvent.title,
        category: existingEvent.category,
        date: existingEvent.date,
        time: existingEvent.time,
        venue: existingEvent.venue,
        organizer: existingEvent.organizer,
        seats: existingEvent.seats,
        description: existingEvent.description,
      });
    }
  }, [existingEvent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...formData, seats: Number(formData.seats) };

    if (isEditMode) {
      updateEvent(eventId, payload);
    } else {
      addEvent(payload);
    }
    navigate("/admin");
  };

  return (
    <div className="page" style={{ maxWidth: 640 }}>
      <Link to="/admin" className="text-link">
        ← Back to Admin Dashboard
      </Link>

      <div className="card" style={{ marginTop: 16 }}>
        <h1>{isEditMode ? `Edit Event (${eventId})` : "Create New Campus Event"}</h1>
        <p className="subtitle" style={{ marginBottom: 18 }}>
          {isEditMode
            ? "Update the event schedule, venue, or seat capacity."
            : "Publish a new event for students to view and register."}
        </p>

        <form onSubmit={handleSubmit} className="stack-form">
          <label>
            Event Title
            <input
              type="text"
              placeholder="e.g., AI & Cloud Computing Summit"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </label>

          <div className="two-col">
            <label>
              Category
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="Technical">Technical</option>
                <option value="Workshop">Workshop</option>
                <option value="Cultural">Cultural</option>
                <option value="Sports">Sports</option>
                <option value="Seminar">Seminar</option>
              </select>
            </label>

            <label>
              Total Seats
              <input
                type="number"
                min="1"
                value={formData.seats}
                onChange={(e) => setFormData({ ...formData, seats: e.target.value })}
                required
              />
            </label>
          </div>

          <div className="two-col">
            <label>
              Event Date
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </label>

            <label>
              Time
              <input
                type="text"
                placeholder="e.g., 11:00 AM"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                required
              />
            </label>
          </div>

          <div className="two-col">
            <label>
              Venue
              <input
                type="text"
                placeholder="e.g., Seminar Hall 2"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                required
              />
            </label>

            <label>
              Organizer
              <input
                type="text"
                placeholder="e.g., Dept. of Computer Application"
                value={formData.organizer}
                onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                required
              />
            </label>
          </div>

          <label>
            Event Description
            <textarea
              rows="3"
              placeholder="Provide details, rules, and highlights of the event..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </label>

          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button type="submit" className="btn btn-primary">
              {isEditMode ? "Save Changes" : "Publish Event"}
            </button>
            <Link to="/admin" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
