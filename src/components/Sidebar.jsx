import { useState } from "react";
import { NavLink } from "react-router-dom";
import { modules } from "../data/modules";
import { FaTachometerAlt, FaBars, FaTimes } from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
      >
        <FaBars />
      </button>

      {isOpen && <div className="sidebar-backdrop" onClick={closeSidebar} />}

      <aside className={"sidebar" + (isOpen ? " is-open" : "")}>
        <div className="sidebar-brand">
          <span className="sidebar-brand-mark">GB</span>
          <div>
            <div className="sidebar-brand-name">GarageBoard</div>
          </div>
          <button
            className="sidebar-close"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className="sidebar-link sidebar-link--home"
            onClick={closeSidebar}
          >
            <FaTachometerAlt className="sidebar-link-icon" />
            <span>Dashboard</span>
          </NavLink>

          <div className="sidebar-divider">Modules</div>

          {modules.map((m) => (
            <NavLink
              key={m.code}
              to={m.status === "active" ? m.path : "#"}
              onClick={(e) => {
                if (m.status !== "active") {
                  e.preventDefault();
                  return;
                }
                closeSidebar();
              }}
              className={({ isActive }) =>
                "sidebar-link" +
                (isActive ? " is-active" : "") +
                (m.status !== "active" ? " is-locked" : "")
              }
            >
              <m.icon className="sidebar-link-icon" />
              <span className="sidebar-link-label">{m.title}</span>
              {m.status !== "active" && <span className="sidebar-pin" />}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="sidebar-footer-dot" />
          Demo build &middot; 3 / {modules.length} modules wired
        </div>
      </aside>
    </>
  );
}