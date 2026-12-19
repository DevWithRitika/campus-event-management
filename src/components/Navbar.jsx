import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          TIU Campus Events
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/events">All Events</NavLink>
          <NavLink to="/student">Student Dashboard</NavLink>
          <NavLink to="/my-registrations">My Registrations</NavLink>
          <NavLink to="/admin" className="admin-link">
            Admin Dashboard
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
