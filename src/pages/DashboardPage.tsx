import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faUserSlash,
  faVideo,
  faCalendarCheck,
  faUserPlus,
  faKey,
  faCalendarDays,
  faUserPen,
  faLock,
  faLockOpen,
  faArrowRight,
  faUsersGear,
  faUserShield,
} from '@fortawesome/free-solid-svg-icons';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/ui/StatCard';
import { IconButton } from '../components/ui/IconButton';
import { ROLE_LABELS } from '../data/mockData';
import './DashboardPage.style.css';

export const DashboardPage: React.FC = () => {
  const {
    adminProfile,
    users,
    conferences,
    calendarEvents,
    activityLogs,
    toggleUserBlock,
  } = useApp();
  const navigate = useNavigate();

  const blockedUsersCount = users.filter((u) => u.status === 'blocked').length;
  const activeConfsCount = conferences.filter((c) => c.status !== 'completed').length;

  return (
    <div className="dashboard-page-root">
      <section className="hero-banner">
        <div className="hero-banner-content">
          <span className="hero-greeting">Welcome to the Administrator Control Center</span>
          <h2 className="hero-title">Hello, {adminProfile.fullName}!</h2>
          <p className="hero-description">
            Manage the entire platform from one place: create and block user accounts,
            grant or revoke permissions, schedule conferences, and edit participant
            calendars in just a few clicks.
          </p>
        </div>

        <div className="hero-quick-actions">
          <IconButton
            icon={faUserPlus}
            label="Users & Permissions"
            variant="primary"
            onClick={() => navigate('/users')}
          />
          <IconButton
            icon={faVideo}
            label="Conferences"
            variant="default"
            onClick={() => navigate('/conferences')}
          />
          <IconButton
            icon={faCalendarDays}
            label="Calendars"
            variant="default"
            onClick={() => navigate('/calendars')}
          />
          <IconButton
            icon={faUserPen}
            label="My Profile"
            variant="default"
            onClick={() => navigate('/profile')}
          />
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          title="Total Users"
          value={users.length}
          subtitle={`Active: ${users.length - blockedUsersCount} · Click to manage`}
          icon={faUsers}
          accentColor="#0071e3"
          onClick={() => navigate('/users')}
        />
        <StatCard
          title="Blocked Accounts"
          value={blockedUsersCount}
          subtitle="Restricted platform access"
          icon={faUserSlash}
          accentColor="#ff3b30"
          onClick={() => navigate('/users')}
        />
        <StatCard
          title="Active Conferences"
          value={activeConfsCount}
          subtitle={`Total sessions in list: ${conferences.length}`}
          icon={faVideo}
          accentColor="#34c759"
          onClick={() => navigate('/conferences')}
        />
        <StatCard
          title="Calendar Events"
          value={calendarEvents.length}
          subtitle="Scheduled slots across users"
          icon={faCalendarCheck}
          accentColor="#ff9500"
          onClick={() => navigate('/calendars')}
        />
      </section>

      <section className="modules-guide-section">
        <div className="section-heading-bar">
          <h3 className="section-title">Quick Section Guide</h3>
          <span className="section-hint">Select any module below to get started</span>
        </div>

        <div className="modules-grid">
          <div className="module-action-card" onClick={() => navigate('/users')}>
            <div className="module-icon-box blue">
              <FontAwesomeIcon icon={faUsersGear} />
            </div>
            <div className="module-body">
              <h4>Users & Permissions</h4>
              <p>
                Create and delete user accounts, block or unblock users, and grant or
                revoke roles and permissions.
              </p>
            </div>
            <div className="module-link">
              <span>Manage Users</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </div>
          </div>

          <div className="module-action-card" onClick={() => navigate('/conferences')}>
            <div className="module-icon-box green">
              <FontAwesomeIcon icon={faVideo} />
            </div>
            <div className="module-body">
              <h4>Conferences</h4>
              <p>
                Create new online conferences, assign speakers, copy room codes, and
                delete completed or canceled sessions.
              </p>
            </div>
            <div className="module-link">
              <span>Open Conferences</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </div>
          </div>

          <div className="module-action-card" onClick={() => navigate('/calendars')}>
            <div className="module-icon-box orange">
              <FontAwesomeIcon icon={faCalendarDays} />
            </div>
            <div className="module-body">
              <h4>User Calendars</h4>
              <p>
                View each participant’s schedule, add new events, update meeting times, or
                remove calendar entries.
              </p>
            </div>
            <div className="module-link">
              <span>Edit Calendars</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </div>
          </div>

          <div className="module-action-card" onClick={() => navigate('/profile')}>
            <div className="module-icon-box purple">
              <FontAwesomeIcon icon={faUserShield} />
            </div>
            <div className="module-body">
              <h4>Personal Profile</h4>
              <p>
                Edit your personal administrator details (name, contact info, job title)
                or delete your own account.
              </p>
            </div>
            <div className="module-link">
              <span>Open My Profile</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-bottom-grid">
        <div className="dashboard-card">
          <div className="card-header-row">
            <div>
              <h3 className="card-heading">Quick User Actions</h3>
              <p className="card-subheading">
                Instantly block/unblock accounts or open full permissions
              </p>
            </div>
            <IconButton
              icon={faKey}
              label="All Users"
              size="sm"
              onClick={() => navigate('/users')}
            />
          </div>

          <div className="compact-list">
            {users.slice(0, 4).map((user) => (
              <div key={user.id} className="compact-list-item">
                <div className="user-identity">
                  <div
                    className="user-avatar-circle"
                    style={{ backgroundColor: user.avatarColor }}
                  >
                    {user.fullName
                      .split(' ')
                      .map((p) => p[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div className="user-text-wrap">
                    <div className="user-name-line">
                      <span className="user-name">{user.fullName}</span>
                      <span className={`role-pill role-${user.role}`}>
                        {ROLE_LABELS[user.role]}
                      </span>
                    </div>
                    <div className="user-meta-line">
                      {user.email} · Active permissions: {user.permissions.length}
                    </div>
                  </div>
                </div>

                <div className="compact-actions">
                  <span
                    className={`status-dot-badge ${
                      user.status === 'active' ? 'active' : 'blocked'
                    }`}
                  >
                    {user.status === 'active' ? 'Active' : 'Blocked'}
                  </span>
                  <IconButton
                    icon={user.status === 'active' ? faLock : faLockOpen}
                    label={user.status === 'active' ? 'Block' : 'Unblock'}
                    variant={user.status === 'active' ? 'warning' : 'success'}
                    size="sm"
                    onClick={() => toggleUserBlock(user.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header-row">
            <div>
              <h3 className="card-heading">Recent Admin Activity</h3>
              <p className="card-subheading">History of latest actions in the panel</p>
            </div>
          </div>

          <div className="activity-timeline">
            {activityLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="timeline-item">
                <div className={`timeline-dot category-${log.category}`} />
                <div className="timeline-body">
                  <div className="timeline-action">{log.action}</div>
                  <div className="timeline-target">{log.target}</div>
                </div>
                <div className="timeline-time">{log.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
