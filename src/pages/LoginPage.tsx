import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSliders,
  faArrowRightToBracket,
  faLock,
  faEnvelope,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { useApp } from '../context/AppContext';
import './LoginPage.style.css';

export const LoginPage: React.FC = () => {
  const { login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('o.kovalenko@confspace.ua');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    navigate('/');
  };

  return (
    <div className="login-page-root">
      <div className="login-card">
        <div className="login-brand-badge">
          <FontAwesomeIcon icon={faSliders} />
        </div>

        <h1 className="login-title">Sign In to ConfSpace Admin</h1>
        <p className="login-subtitle">
          Control center for user profiles, access permissions, conferences, and calendars
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="field-group">
            <label className="field-label">Corporate Email</label>
            <div className="input-with-icon">
              <FontAwesomeIcon icon={faEnvelope} className="input-prefix-icon" />
              <input
                type="email"
                className="login-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@confspace.ua"
                required
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">Administrator Password</label>
            <div className="input-with-icon">
              <FontAwesomeIcon icon={faLock} className="input-prefix-icon" />
              <input
                type="password"
                className="login-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button type="submit" className="submit-btn">
            <FontAwesomeIcon icon={faArrowRightToBracket} />
            <span>Sign In to Admin Panel</span>
          </button>
        </form>

        <div className="security-notice">
          <FontAwesomeIcon icon={faShieldHalved} className="notice-icon" />
          <div>
            <strong>Authorized Administrator Access Only</strong>
            <p>
              Self-registration is disabled in the admin panel. New accounts and permissions
              are provisioned exclusively by system administrators.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
