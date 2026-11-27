import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFloppyDisk,
  faTrashCan,
  faShieldHalved,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';
import { useApp } from '../context/AppContext';
import { IconButton } from '../components/ui/IconButton';
import { Modal } from '../components/ui/Modal';
import './ProfilePage.style.css';

export const ProfilePage: React.FC = () => {
  const { adminProfile, updateAdminProfile, deleteOwnAccount } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(adminProfile.fullName);
  const [email, setEmail] = useState(adminProfile.email);
  const [title, setTitle] = useState(adminProfile.title);
  const [department, setDepartment] = useState(adminProfile.department);
  const [phone, setPhone] = useState(adminProfile.phone);
  const [bio, setBio] = useState(adminProfile.bio);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const initials = fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAdminProfile({
      fullName: fullName.trim() || adminProfile.fullName,
      email: email.trim() || adminProfile.email,
      title: title.trim(),
      department: department.trim(),
      phone: phone.trim(),
      bio: bio.trim(),
    });
  };

  const handleConfirmDeleteOwnAccount = () => {
    setIsDeleteModalOpen(false);
    deleteOwnAccount();
    navigate('/login');
  };

  return (
    <div className="profile-page-root">
      <div className="left-column-stack">
        <div className="profile-card profile-identity-card">
          <div className="profile-big-avatar">{initials}</div>
          <h2 className="profile-display-name">{adminProfile.fullName}</h2>
          <p className="profile-display-email">{adminProfile.email}</p>

          <div className="profile-role-pill">
            <FontAwesomeIcon icon={faShieldHalved} />
            <span>{adminProfile.title}</span>
          </div>

          <div className="profile-meta-divider" />

          <div className="profile-kv-list">
            <div className="profile-kv-row">
              <span>Department</span>
              <strong>{adminProfile.department}</strong>
            </div>
            <div className="profile-kv-row">
              <span>Phone</span>
              <strong>{adminProfile.phone}</strong>
            </div>
            <div className="profile-kv-row">
              <span>Last Login</span>
              <strong>{adminProfile.lastLogin}</strong>
            </div>
          </div>
        </div>

        <div className="profile-card danger-zone-card">
          <div className="danger-header">
            <FontAwesomeIcon icon={faTriangleExclamation} className="danger-icon" />
            <div>
              <h3 className="danger-title">Delete Account</h3>
              <p className="danger-subtitle">Permanent removal of your profile</p>
            </div>
          </div>
          <p className="danger-body-text">
            Deleting your administrator account will close your profile and immediately end
            your current admin session.
          </p>
          <IconButton
            icon={faTrashCan}
            label="Delete My Account"
            variant="danger"
            onClick={() => setIsDeleteModalOpen(true)}
          />
        </div>
      </div>

      <div className="profile-card">
        <div className="card-header-row">
          <div>
            <h3 className="card-heading">Edit Personal Profile</h3>
            <p className="card-subheading">
              Update your personal details or contact information and click Save
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="profile-form-stack">
          <div className="form-row-2col">
            <div className="field-group">
              <label className="field-label">Full Name</label>
              <input
                type="text"
                className="field-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label">Corporate Email</label>
              <input
                type="email"
                className="field-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-2col">
            <div className="field-group">
              <label className="field-label">Job Title</label>
              <input
                type="text"
                className="field-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Department</label>
              <input
                type="text"
                className="field-input"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">Phone Number</label>
            <input
              type="text"
              className="field-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label">About / Bio</label>
            <textarea
              className="field-textarea"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>

          <div className="profile-save-bar">
            <IconButton
              type="submit"
              icon={faFloppyDisk}
              label="Save Profile Changes"
              variant="primary"
            />
          </div>
        </form>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Account Deletion"
        subtitle="Are you sure you want to delete your personal administrator account?"
        maxWidth="450px"
      >
        <div className="modal-form-stack">
          <p className="confirm-text">
            The account for <strong>{adminProfile.fullName}</strong> ({adminProfile.email})
            will be permanently deleted, and you will be signed out of the admin panel.
          </p>
          <div className="modal-footer-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </button>
            <IconButton
              icon={faTrashCan}
              label="Yes, Delete Account"
              variant="danger"
              onClick={handleConfirmDeleteOwnAccount}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
