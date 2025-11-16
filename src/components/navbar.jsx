import { useState } from "react";
import "./navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(true);

  return (
    <div className={open ? "sidebar open" : "sidebar"}>
      <div className="top-section">
        <h2 className="logo">Gokulesh School</h2>
        <button className="toggle-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/dashboard">
            <span className="icon">🏠</span>
            <span className="text">Dashboard</span>
          </Link>
        </li>

        <li>
          <Link to="/students">
            <span className="icon">👨‍🎓</span>
            <span className="text">Students</span>
          </Link>
        </li>

        <li>
          <Link to="/attendance">
            <span className="icon">🗓️</span>
            <span className="text">Attendance</span>
          </Link>
        </li>

        <li>
          <Link to="/results">
            <span className="icon">📄</span>
            <span className="text">Results</span>
          </Link>
        </li>

      </ul>
    </div>
  );
}
