import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { EventProvider } from "./context/EventContext";
import Navbar from "./components/Navbar";
import "./App.css";

// Dynamic Lazy Loading of Route Components
const Home = lazy(() => import("./components/Home"));
const AllEvents = lazy(() => import("./components/AllEvents"));
const EventDetails = lazy(() => import("./components/EventDetails"));
const StudentDashboard = lazy(() => import("./components/StudentDashboard"));
const MyRegistrations = lazy(() => import("./components/MyRegistrations"));
const AdminDashboard = lazy(() => import("./components/AdminDashboard"));
const EventForm = lazy(() => import("./components/EventForm"));

function LoadingFallback() {
  return (
    <div className="loader-box">
      <div className="spinner" />
      <p>Loading module dynamically...</p>
    </div>
  );
}

export default function App() {
  return (
    <EventProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />

          <main className="main-content">
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<AllEvents />} />
                <Route path="/events/:eventId" element={<EventDetails />} />
                <Route path="/student" element={<StudentDashboard />} />
                <Route path="/my-registrations" element={<MyRegistrations />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/new" element={<EventForm />} />
                <Route path="/admin/edit/:eventId" element={<EventForm />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          <footer className="footer">
            Techno India University • Campus Event Management System (React JS Lab)
          </footer>
        </div>
      </BrowserRouter>
    </EventProvider>
  );
}
