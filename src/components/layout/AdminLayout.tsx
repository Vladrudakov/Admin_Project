import React, { useState } from 'react';
import { Navigate, NavLink, Outlet } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faChartPie,
  faUsersGear,
  faVideo,
  faCalendarDays,
  faUserShield,
} from '@fortawesome/free-solid-svg-icons';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useApp } from '../../context/AppContext';
import './AdminLayout.style.css';

export const AdminLayout: React.FC = () => {
  const { isAuthenticated, toast } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="admin-layout-root">
      <Sidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <div className="admin-main-area">
        <Topbar onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
        <main className="admin-page-content">
          <Outlet />
        </main>
      </div>

      <nav className="mobile-bottom-nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
        >
          <FontAwesomeIcon icon={faChartPie} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
        >
          <FontAwesomeIcon icon={faUsersGear} />
          <span>Users</span>
        </NavLink>
        <NavLink
          to="/conferences"
          className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
        >
          <FontAwesomeIcon icon={faVideo} />
          <span>Conferences</span>
        </NavLink>
        <NavLink
          to="/calendars"
          className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
        >
          <FontAwesomeIcon icon={faCalendarDays} />
          <span>Calendars</span>
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
        >
          <FontAwesomeIcon icon={faUserShield} />
          <span>Profile</span>
        </NavLink>
      </nav>

      {toast && (
        <div className={`admin-toast toast-${toast.type}`}>
          <FontAwesomeIcon
            icon={
              toast.type === 'success'
                ? faCircleCheck
                : toast.type === 'danger'
                  ? faCircleExclamation
                  : faCircleInfo
            }
          />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
};
