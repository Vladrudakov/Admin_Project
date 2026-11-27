import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartPie,
  faUsersGear,
  faVideo,
  faCalendarDays,
  faUserShield,
  faRightFromBracket,
  faSliders,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { useApp } from '../../context/AppContext';
import './Sidebar.style.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { users, conferences, calendarEvents, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    onClose();
    logout();
    navigate('/login');
  };

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar-root ${isOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo-box">
            <FontAwesomeIcon icon={faSliders} />
          </div>
          <div className="brand-text">
            <span className="brand-title">ConfSpace</span>
            <span className="brand-subtitle">Admin Panel</span>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="sidebar-section-label">MANAGEMENT</div>
        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon color-blue">
              <FontAwesomeIcon icon={faChartPie} />
            </span>
            <div className="sidebar-link-copy">
              <span className="sidebar-link-text">Dashboard</span>
              <span className="sidebar-link-hint">Overview & quick actions</span>
            </div>
          </NavLink>

          <NavLink
            to="/users"
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon color-indigo">
              <FontAwesomeIcon icon={faUsersGear} />
            </span>
            <div className="sidebar-link-copy">
              <span className="sidebar-link-text">Users & Permissions</span>
              <span className="sidebar-link-hint">Accounts, roles, blocking</span>
            </div>
            <span className="sidebar-badge">{users.length}</span>
          </NavLink>

          <NavLink
            to="/conferences"
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon color-green">
              <FontAwesomeIcon icon={faVideo} />
            </span>
            <div className="sidebar-link-copy">
              <span className="sidebar-link-text">Conferences</span>
              <span className="sidebar-link-hint">Create & remove sessions</span>
            </div>
            <span className="sidebar-badge">{conferences.length}</span>
          </NavLink>

          <NavLink
            to="/calendars"
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon color-orange">
              <FontAwesomeIcon icon={faCalendarDays} />
            </span>
            <div className="sidebar-link-copy">
              <span className="sidebar-link-text">User Calendars</span>
              <span className="sidebar-link-hint">Edit participant schedules</span>
            </div>
            <span className="sidebar-badge">{calendarEvents.length}</span>
          </NavLink>
        </nav>

        <div className="sidebar-section-label">PERSONAL ACCOUNT</div>
        <nav className="sidebar-nav">
          <NavLink
            to="/profile"
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon color-purple">
              <FontAwesomeIcon icon={faUserShield} />
            </span>
            <div className="sidebar-link-copy">
              <span className="sidebar-link-text">My Profile</span>
              <span className="sidebar-link-hint">Personal info & account</span>
            </div>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="sidebar-logout-btn" onClick={handleLogout}>
            <FontAwesomeIcon icon={faRightFromBracket} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
