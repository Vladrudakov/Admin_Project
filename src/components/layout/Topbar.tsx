import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faUserPen,
} from '@fortawesome/free-solid-svg-icons';
import { useApp } from '../../context/AppContext';
import './Topbar.style.css';

interface TopbarProps {
  onOpenMobileMenu: () => void;
}

const ROUTE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/': {
    title: 'Dashboard',
    subtitle: 'All primary actions and platform statistics on a single screen',
  },
  '/users': {
    title: 'Users & Permissions',
    subtitle: 'Create, block, unblock, or delete users and configure access rights',
  },
  '/conferences': {
    title: 'Conferences',
    subtitle: 'Schedule new online conferences and manage active or past sessions',
  },
  '/calendars': {
    title: 'User Calendars',
    subtitle: 'Select a participant to view or edit their personal calendar schedule',
  },
  '/profile': {
    title: 'My Personal Profile',
    subtitle: 'Edit your administrator details or delete your own account',
  },
};

export const Topbar: React.FC<TopbarProps> = ({ onOpenMobileMenu }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { adminProfile } = useApp();

  const currentMeta = ROUTE_TITLES[pathname] || {
    title: 'Control Center',
    subtitle: 'ConfSpace Admin',
  };

  const initials = adminProfile.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  return (
    <header className="topbar-root">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-trigger"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
        >
          <FontAwesomeIcon icon={faBars} />
        </button>
        <div className="topbar-titles">
          <h1 className="topbar-title">{currentMeta.title}</h1>
          <p className="topbar-subtitle">{currentMeta.subtitle}</p>
        </div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="topbar-profile-chip"
          onClick={() => navigate('/profile')}
          title="Go to personal profile"
        >
          <div className="topbar-avatar">{initials}</div>
          <div className="topbar-profile-info">
            <span className="topbar-profile-name">{adminProfile.fullName}</span>
            <span className="topbar-profile-role">
              <FontAwesomeIcon icon={faUserPen} /> My Profile
            </span>
          </div>
        </button>
      </div>
    </header>
  );
};
