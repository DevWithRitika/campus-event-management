import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { events, registrations, registerStudent } = useEvents();

  const event = events.find((e) => e.id === eventId);

  const [form, setForm] = useState({
    studentName: "",
    rollNo: "",
    email: "",
    department: "BCA",
  });
  const [feedback, setFeedback] = useState(null);

  if (!event) {
    return (
      <div className="page empty-box">
        <h2>Event Not Found</h2>
        <p>The event you are looking for may have been removed.</p>
        <Link to="/events" className="btn btn-primary" style={{ marginTop: 12 }}>
          Back to All Events
        </Link>
      </div>
    );
  }

  const bookedCount = registrations.filter((r) => r.eventId === event.id).length;
  const seatsLeft = Math.max(0, event.seats - bookedCount);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (seatsLeft === 0) {
      setFeedback({ ok: false, message: "Sorry, all seats for this event are full." });
      return;
    }

    const res = registerStudent(event.id, form);
    setFeedback(res);

    if (res.ok) {
      setForm({ studentName: "", rollNo: "", email: "", department: "BCA" });
    }
  };

  return (
    <div className="page">
      <Link to="/events" className="text-link">
        ← Back to All Events
      </Link>

      <div className="details-layout" style={{ marginTop: 16 }}>
        {/* Left: Event Details */}
        <div className="card">
          <div className="card-top">
            <span className="tag">{event.category}</span>
            <span className="seats-badge">ID: {event.id}</span>
          </div>
          <h1 style={{ fontSize: "1.6rem", margin: "10px 0" }}>{event.title}</h1>
          <p className="desc" style={{ fontSize: "1rem", marginBottom: 18 }}>
            {event.description}
          </p>

          <div className="info-list">
            <div>
              <strong>📅 Date:</strong> {event.date}
            </div>
            <div>
              <strong>⏰ Time:</strong> {event.time}
            </div>
            <div>
              <strong>📍 Venue:</strong> {event.venue}
            </div>
            <div>
              <strong>🏛️ Organizer:</strong> {event.organizer}
            </div>
            <div>
              <strong>🎟️ Availability:</strong> {seatsLeft} / {event.seats} seats available
            </div>
          </div>
        </div>

        {/* Right: Student Registration Form */}
        <div className="card">
          <h2>Student Registration</h2>
          <p className="subtitle" style={{ marginBottom: 14 }}>
            Fill in your university details to reserve your seat.
          </p>

          <form onSubmit={handleSubmit} className="stack-form">
            <label>
              Full Name
              <input
                type="text"
                placeholder="e.g., Ritika Chatterjee"
                value={form.studentName}
                onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                required
              />
            </label>

            <label>
              University Roll Number
              <input
                type="text"
                placeholder="e.g., 2550"
                value={form.rollNo}
                onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                placeholder="student@tiu.edu.in"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </label>

            <label>
              Department
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
              >
                <option value="BCA">BCA</option>
                <option value="MCA">MCA</option>
                <option value="B.Tech CSE">B.Tech CSE</option>
                <option value="BBA">BBA</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={seatsLeft === 0}
            >
              {seatsLeft === 0 ? "Event Full" : "Confirm Registration"}
            </button>
          </form>

          {feedback && (
            <div className={`alert ${feedback.ok ? "alert-success" : "alert-error"}`}>
              <p>{feedback.message}</p>
              {feedback.ok && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ marginTop: 8 }}
                  onClick={() => navigate("/my-registrations")}
                >
                  View My Registrations
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
