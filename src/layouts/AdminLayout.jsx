import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import logo from "../assets/lebanese-university-logo.png";
import ChangePasswordModal from "../components/ChangePasswordModal";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [mandatoryPasswordChange, setMandatoryPasswordChange] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    if (storedUser?.mustChangePassword) {
      setMandatoryPasswordChange(true);
      setShowChangePassword(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="portal-layout">
      {/* TOP BAR */}
      <header className="portal-topbar">
        <div
          className="portal-brand"
          onClick={() => navigate("/dashboard")}
          style={{ cursor: "pointer" }}
        >
          <img src={logo} alt="Lebanese University Logo" />
          <div>
            <h2>ExamFlow</h2>
            <p>Faculty of Sciences</p>
          </div>
        </div>

        <div className="portal-actions">
          <button onClick={handleLogout}>Logout</button>
          <button
            type="button"
            className="portal-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav
        className={`portal-menu${menuOpen ? " is-open" : ""}`}
        onClick={(e) => {
          if (e.target.closest("a")) setMenuOpen(false);
        }}
      >
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/departments">Departments</NavLink>
        <NavLink to="/majors">Majors & Courses</NavLink>
        <NavLink to="/exam-sessions">Exam Sessions</NavLink>
        <NavLink to="/schedule">Schedule</NavLink>
        <NavLink to="/exam-schedules">Approvals</NavLink>
        <NavLink to="/final-schedule">Final Schedule</NavLink>
        <button
          type="button"
          className="portal-menu-action"
          onClick={() => {
            setShowChangePassword(true);
            setMenuOpen(false);
          }}
        >
          Change Password
        </button>
      </nav>

      <main className="portal-content">
        <Outlet />
      </main>

      {showChangePassword && (
        <ChangePasswordModal
          mandatory={mandatoryPasswordChange}
          onClose={() => {
            setShowChangePassword(false);
            setMandatoryPasswordChange(false);
          }}
        />
      )}
    </div>
  );
}

export default AdminLayout;