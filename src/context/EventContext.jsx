import { createContext, useContext, useState, useEffect } from "react";

const EventContext = createContext(null);

const EVENTS_KEY = "tiu_campus_events_v1";
const REGISTRATIONS_KEY = "tiu_campus_registrations_v1";

const INITIAL_EVENTS = [
  {
    id: "EVT-101",
    title: "TechnoHack 2026 - 24hr Hackathon",
    category: "Technical",
    date: "2026-12-28",
    time: "10:00 AM",
    venue: "Main Auditorium, Block A",
    organizer: "Dept. of Computer Application",
    seats: 120,
    description:
      "Build full-stack and AI prototypes in teams of 2-4. Exciting prizes and internship opportunities for top teams.",
  },
  {
    id: "EVT-102",
    title: "React & Modern Web Workshop",
    category: "Workshop",
    date: "2027-01-05",
    time: "02:00 PM",
    venue: "Lab 3, IT Building",
    organizer: "Coding Club TIU",
    seats: 60,
    description:
      "Hands-on workshop covering React Hooks, React Router, Lazy Loading, and deploying apps to Vercel.",
  },
  {
    id: "EVT-103",
    title: "Annual Cultural Fest - Rhythms",
    category: "Cultural",
    date: "2027-01-12",
    time: "04:30 PM",
    venue: "Open Air Amphitheatre",
    organizer: "Student Cultural Committee",
    seats: 300,
    description:
      "Music, dance, drama, and fashion showcase performed by students across all departments.",
  },
  {
    id: "EVT-104",
    title: "Inter-Department Cricket Tournament",
    category: "Sports",
    date: "2027-01-18",
    time: "09:00 AM",
    venue: "University Sports Ground",
    organizer: "TIU Sports Council",
    seats: 160,
    description:
      "Knockout T10 cricket championship between BCA, MCA, and B.Tech squads.",
  },
];

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem(EVENTS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  });

  const [registrations, setRegistrations] = useState(() => {
    try {
      const saved = localStorage.getItem(REGISTRATIONS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
  }, [registrations]);

  // Admin: Add Event
  const addEvent = (newEvent) => {
    const eventWithId = {
      ...newEvent,
      id: `EVT-${Math.floor(100 + Math.random() * 900)}`,
    };
    setEvents((prev) => [eventWithId, ...prev]);
  };

  // Admin: Update Event
  const updateEvent = (id, updatedData) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, ...updatedData } : ev))
    );
  };

  // Admin: Delete Event (and clean up its registrations)
  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    setRegistrations((prev) => prev.filter((reg) => reg.eventId !== id));
  };

  // Student: Register for Event
  const registerStudent = (eventId, studentInfo) => {
    const alreadyRegistered = registrations.some(
      (r) =>
        r.eventId === eventId &&
        r.rollNo.trim().toLowerCase() === studentInfo.rollNo.trim().toLowerCase()
    );

    if (alreadyRegistered) {
      return { ok: false, message: "This Roll Number is already registered for this event." };
    }

    const record = {
      regId: `REG-${Date.now().toString().slice(-6)}`,
      eventId,
      studentName: studentInfo.studentName.trim(),
      rollNo: studentInfo.rollNo.trim(),
      email: studentInfo.email.trim(),
      department: studentInfo.department.trim(),
      registeredAt: new Date().toLocaleDateString(),
    };

    setRegistrations((prev) => [record, ...prev]);
    return { ok: true, message: "Registration successful!" };
  };

  // Student: Cancel Registration
  const cancelRegistration = (regId) => {
    setRegistrations((prev) => prev.filter((r) => r.regId !== regId));
  };

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        addEvent,
        updateEvent,
        deleteEvent,
        registerStudent,
        cancelRegistration,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  return useContext(EventContext);
}
