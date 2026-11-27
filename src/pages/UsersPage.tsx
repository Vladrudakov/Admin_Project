import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserPlus,
  faMagnifyingGlass,
  faKey,
  faLock,
  faLockOpen,
  faTrashCan,
  faCalendarDays,
  faCheck,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { IconButton } from '../components/ui/IconButton';
import { Modal } from '../components/ui/Modal';
import {
  PERMISSIONS_CATALOG,
  ROLE_DEFAULT_PERMISSIONS,
  ROLE_LABELS,
} from '../data/mockData';
import { PermissionKey, User, UserRole } from '../types';
import './UsersPage.style.css';

export const UsersPage: React.FC = () => {
  const {
    users,
    createUser,
    deleteUser,
    toggleUserBlock,
    updateUserPermissions,
  } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'blocked'>('all');

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newFullName, setNewFullName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newDepartment, setNewDepartment] = useState('Engineering');
  const [newRole, setNewRole] = useState<UserRole>('participant');

  const [editingPermissionsUser, setEditingPermissionsUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>('participant');
  const [selectedPerms, setSelectedPerms] = useState<PermissionKey[]>([]);

  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenCreate = () => {
    setNewFullName('');
    setNewEmail('');
    setNewDepartment('Engineering');
    setNewRole('participant');
    setIsCreateOpen(true);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim() || !newEmail.trim()) return;
    createUser({
      fullName: newFullName.trim(),
      email: newEmail.trim(),
      department: newDepartment.trim() || 'General',
      role: newRole,
    });
    setIsCreateOpen(false);
  };

  const handleOpenPermissions = (user: User) => {
    setEditingPermissionsUser(user);
    setSelectedRole(user.role);
    setSelectedPerms([...user.permissions]);
  };

  const handleRolePresetChange = (role: UserRole) => {
    setSelectedRole(role);
    setSelectedPerms([...ROLE_DEFAULT_PERMISSIONS[role]]);
  };

  const togglePermissionItem = (perm: PermissionKey) => {
    setSelectedPerms((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const handleGrantAll = () => {
    setSelectedPerms(PERMISSIONS_CATALOG.map((p) => p.key));
  };

  const handleRevokeAll = () => {
    setSelectedPerms([]);
  };

  const handleSavePermissions = () => {
    if (!editingPermissionsUser) return;
    updateUserPermissions(editingPermissionsUser.id, selectedRole, selectedPerms);
    setEditingPermissionsUser(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingUser) return;
    deleteUser(deletingUser.id);
    setDeletingUser(null);
  };

  const getPermLabel = (key: PermissionKey) =>
    PERMISSIONS_CATALOG.find((p) => p.key === key)?.label || key;

  return (
    <div className="users-page-root">
      <div className="toolbar-card">
        <div className="toolbar-left">
          <div className="search-box">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
            <input
              type="text"
              placeholder="Search by name, email, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="segmented-control">
            <button
              type="button"
              className={statusFilter === 'all' ? 'active' : ''}
              onClick={() => setStatusFilter('all')}
            >
              All ({users.length})
            </button>
            <button
              type="button"
              className={statusFilter === 'active' ? 'active' : ''}
              onClick={() => setStatusFilter('active')}
            >
              Active ({users.filter((u) => u.status === 'active').length})
            </button>
            <button
              type="button"
              className={statusFilter === 'blocked' ? 'active' : ''}
              onClick={() => setStatusFilter('blocked')}
            >
              Blocked ({users.filter((u) => u.status === 'blocked').length})
            </button>
          </div>
        </div>

        <IconButton
          icon={faUserPlus}
          label="Create User"
          variant="primary"
          onClick={handleOpenCreate}
        />
      </div>

      <div className="table-container-card">
        <table className="users-table">
          <thead>
            <tr>
              <th>User & Department</th>
              <th>Role & Granted Permissions</th>
              <th>Status</th>
              <th className="text-right">User Management Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-table-cell">
                  No users found matching your criteria.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className={user.status === 'blocked' ? 'row-blocked' : ''}
                >
                  <td data-label="User">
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
                      <div className="user-main-info">
                        <div className="user-name">{user.fullName}</div>
                        <div className="user-meta-line">{user.email}</div>
                        <span className="dept-tag">{user.department}</span>
                      </div>
                    </div>
                  </td>

                  <td data-label="Role & Permissions">
                    <div className="role-perms-cell">
                      <span className={`role-pill role-${user.role}`}>
                        {ROLE_LABELS[user.role]}
                      </span>
                      <div className="perm-tags-wrap">
                        {user.permissions.length === 0 ? (
                          <span className="perm-mini-tag empty">View Only</span>
                        ) : (
                          <>
                            {user.permissions.slice(0, 2).map((pKey) => (
                              <span key={pKey} className="perm-mini-tag">
                                {getPermLabel(pKey)}
                              </span>
                            ))}
                            {user.permissions.length > 2 && (
                              <span className="perm-mini-tag more">
                                +{user.permissions.length - 2} more
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </td>

                  <td data-label="Status">
                    <span
                      className={`status-dot-badge ${user.status === 'active' ? 'active' : 'blocked'
                        }`}
                    >
                      {user.status === 'active' ? 'Active' : 'Blocked'}
                    </span>
                  </td>

                  <td data-label="Actions">
                    <div className="table-actions-group">
                      <IconButton
                        icon={faKey}
                        label="Permissions"
                        size="sm"
                        variant="default"
                        title="Grant or revoke permissions"
                        onClick={() => handleOpenPermissions(user)}
                      />
                      <IconButton
                        icon={faCalendarDays}
                        label="Calendar"
                        size="sm"
                        variant="default"
                        title="Edit user calendar"
                        onClick={() => navigate(`/calendars?userId=${user.id}`)}
                      />
                      <IconButton
                        icon={user.status === 'active' ? faLock : faLockOpen}
                        label={user.status === 'active' ? 'Block' : 'Unblock'}
                        size="sm"
                        variant={user.status === 'active' ? 'warning' : 'success'}
                        onClick={() => toggleUserBlock(user.id)}
                      />
                      <IconButton
                        icon={faTrashCan}
                        label="Delete"
                        size="sm"
                        variant="danger"
                        title="Delete user account"
                        onClick={() => setDeletingUser(user)}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New User"
        subtitle="Enter user details and select an initial role to assign default permissions"
      >
        <form onSubmit={handleCreateSubmit} className="modal-form-stack">
          <div className="field-group">
            <label className="field-label">Full Name</label>
            <input
              type="text"
              className="field-input"
              placeholder="e.g. Олена Савченко"
              value={newFullName}
              onChange={(e) => setNewFullName(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label className="field-label">Corporate Email</label>
            <input
              type="email"
              className="field-input"
              placeholder="o.savchenko@confspace.ua"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-row-2col">
            <div className="field-group">
              <label className="field-label">Department / Team</label>
              <input
                type="text"
                className="field-input"
                value={newDepartment}
                onChange={(e) => setNewDepartment(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label">Initial Role</label>
              <select
                className="field-select"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as UserRole)}
              >
                <option value="participant">Participant</option>
                <option value="speaker">Speaker</option>
                <option value="moderator">Moderator</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="modal-footer-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsCreateOpen(false)}
            >
              Cancel
            </button>
            <IconButton
              type="submit"
              icon={faUserPlus}
              label="Create User"
              variant="primary"
            />
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(editingPermissionsUser)}
        onClose={() => setEditingPermissionsUser(null)}
        title="Grant & Revoke Permissions"
        subtitle={
          editingPermissionsUser
            ? `User: ${editingPermissionsUser.fullName} (${editingPermissionsUser.email})`
            : ''
        }
        maxWidth="620px"
      >
        {editingPermissionsUser && (
          <div className="modal-form-stack">
            <div className="field-group">
              <label className="field-label">1. Select System Role Preset</label>
              <div className="role-selector-grid">
                {(['participant', 'speaker', 'moderator', 'admin'] as UserRole[]).map(
                  (r) => (
                    <button
                      key={r}
                      type="button"
                      className={`role-option-btn ${selectedRole === r ? 'selected' : ''}`}
                      onClick={() => handleRolePresetChange(r)}
                    >
                      <FontAwesomeIcon icon={faShieldHalved} />
                      <span>{ROLE_LABELS[r]}</span>
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="field-group">
              <div className="perms-header-line">
                <label className="field-label">
                  2. Granular Permissions ({selectedPerms.length} of{' '}
                  {PERMISSIONS_CATALOG.length})
                </label>
                <div className="perms-quick-links">
                  <button type="button" onClick={handleGrantAll}>
                    Grant All
                  </button>
                  <span>·</span>
                  <button type="button" onClick={handleRevokeAll}>
                    Revoke All
                  </button>
                </div>
              </div>

              <div className="permissions-checklist">
                {PERMISSIONS_CATALOG.map((perm) => {
                  const isChecked = selectedPerms.includes(perm.key);
                  return (
                    <div
                      key={perm.key}
                      className={`permission-toggle-row ${isChecked ? 'checked' : ''}`}
                      onClick={() => togglePermissionItem(perm.key)}
                    >
                      <div className="perm-checkbox">
                        {isChecked && <FontAwesomeIcon icon={faCheck} />}
                      </div>
                      <div className="perm-info">
                        <div className="perm-title">{perm.label}</div>
                        <div className="perm-desc">{perm.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="modal-footer-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setEditingPermissionsUser(null)}
              >
                Cancel
              </button>
              <IconButton
                icon={faCheck}
                label="Save Permissions"
                variant="primary"
                onClick={handleSavePermissions}
              />
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(deletingUser)}
        onClose={() => setDeletingUser(null)}
        title="Delete User Account"
        subtitle="Confirm permanent removal of this user account"
        maxWidth="440px"
      >
        {deletingUser && (
          <div className="modal-form-stack">
            <p className="confirm-text">
              Are you sure you want to permanently delete the account for{' '}
              <strong>{deletingUser.fullName}</strong> ({deletingUser.email})? All events
              in their calendar will also be removed.
            </p>
            <div className="modal-footer-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeletingUser(null)}
              >
                Cancel
              </button>
              <IconButton
                icon={faTrashCan}
                label="Delete Account"
                variant="danger"
                onClick={handleConfirmDelete}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
