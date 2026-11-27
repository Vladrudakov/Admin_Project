import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faVideo,
  faTrashCan,
  faClock,
  faUsers,
  faUserTie,
  faHashtag,
  faCopy,
} from '@fortawesome/free-solid-svg-icons';
import { useApp } from '../context/AppContext';
import { IconButton } from '../components/ui/IconButton';
import { Modal } from '../components/ui/Modal';
import { Conference, ConferenceStatus } from '../types';
import './ConferencesPage.style.css';

const STATUS_LABELS: Record<ConferenceStatus, string> = {
  live: 'Live Now',
  scheduled: 'Scheduled',
  completed: 'Completed',
};

export const ConferencesPage: React.FC = () => {
  const { conferences, users, createConference, deleteConference, showToast } = useApp();

  const [statusFilter, setStatusFilter] = useState<'all' | ConferenceStatus>('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deletingConf, setDeletingConf] = useState<Conference | null>(null);

  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [hostId, setHostId] = useState(users[0]?.id || '');
  const [date, setDate] = useState('2026-11-05');
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('15:30');
  const [maxParticipants, setMaxParticipants] = useState(50);

  const filteredConferences = conferences.filter(
    (c) => statusFilter === 'all' || c.status === statusFilter
  );

  const handleOpenCreate = () => {
    setTitle('');
    setTopic('');
    setHostId(users[0]?.id || '');
    setDate('2026-11-05');
    setStartTime('14:00');
    setEndTime('15:30');
    setMaxParticipants(50);
    setIsCreateOpen(true);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const hostUser = users.find((u) => u.id === hostId);
    createConference({
      title: title.trim(),
      topic: topic.trim() || 'Online conference session & team discussion',
      hostId,
      hostName: hostUser ? hostUser.fullName : 'Administrator',
      date,
      startTime,
      endTime,
      maxParticipants: Number(maxParticipants) || 50,
    });
    setIsCreateOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deletingConf) return;
    deleteConference(deletingConf.id);
    setDeletingConf(null);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    showToast(`Room code ${code} copied to clipboard`, 'info');
  };

  return (
    <div className="conferences-page-root">
      <div className="toolbar-card">
        <div className="segmented-control">
          <button
            type="button"
            className={statusFilter === 'all' ? 'active' : ''}
            onClick={() => setStatusFilter('all')}
          >
            All ({conferences.length})
          </button>
          <button
            type="button"
            className={statusFilter === 'live' ? 'active' : ''}
            onClick={() => setStatusFilter('live')}
          >
            Live ({conferences.filter((c) => c.status === 'live').length})
          </button>
          <button
            type="button"
            className={statusFilter === 'scheduled' ? 'active' : ''}
            onClick={() => setStatusFilter('scheduled')}
          >
            Scheduled ({conferences.filter((c) => c.status === 'scheduled').length})
          </button>
          <button
            type="button"
            className={statusFilter === 'completed' ? 'active' : ''}
            onClick={() => setStatusFilter('completed')}
          >
            Completed ({conferences.filter((c) => c.status === 'completed').length})
          </button>
        </div>

        <IconButton
          icon={faPlus}
          label="Create Conference"
          variant="primary"
          onClick={handleOpenCreate}
        />
      </div>

      <div className="conferences-grid">
        {filteredConferences.map((conf) => {
          const fillPercent = Math.min(
            100,
            Math.round((conf.participantsCount / conf.maxParticipants) * 100)
          );
          return (
            <div key={conf.id} className="conference-card">
              <div className="conf-card-top">
                <span className={`conf-status-badge status-${conf.status}`}>
                  <FontAwesomeIcon icon={faVideo} />
                  <span>{STATUS_LABELS[conf.status]}</span>
                </span>

                <div className="conf-top-actions">
                  <button
                    type="button"
                    className="room-code-chip"
                    onClick={() => handleCopyCode(conf.roomCode)}
                    title="Copy room code"
                  >
                    <FontAwesomeIcon icon={faHashtag} />
                    <span>{conf.roomCode}</span>
                    <FontAwesomeIcon icon={faCopy} className="copy-mini-icon" />
                  </button>

                  <IconButton
                    icon={faTrashCan}
                    label="Delete"
                    variant="danger"
                    size="sm"
                    onClick={() => setDeletingConf(conf)}
                  />
                </div>
              </div>

              <h3 className="conf-title">{conf.title}</h3>
              <p className="conf-topic">{conf.topic}</p>

              <div className="conf-meta-list">
                <div className="conf-meta-item">
                  <FontAwesomeIcon icon={faUserTie} />
                  <span>
                    Host: <strong>{conf.hostName}</strong>
                  </span>
                </div>
                <div className="conf-meta-item">
                  <FontAwesomeIcon icon={faClock} />
                  <span>
                    Date & Time: <strong>{conf.date}</strong> ({conf.startTime} –{' '}
                    {conf.endTime})
                  </span>
                </div>
              </div>

              <div className="conf-capacity-box">
                <div className="capacity-labels">
                  <span>
                    <FontAwesomeIcon icon={faUsers} /> Participants:{' '}
                    {conf.participantsCount} of {conf.maxParticipants}
                  </span>
                  <span>{fillPercent}%</span>
                </div>
                <div className="capacity-bar-track">
                  <div
                    className="capacity-bar-fill"
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Conference"
        subtitle="Set up conference title, host speaker, date, and participant limit"
      >
        <form onSubmit={handleCreateSubmit} className="modal-form-stack">
          <div className="field-group">
            <label className="field-label">Conference Title</label>
            <input
              type="text"
              className="field-input"
              placeholder="e.g. Weekly Product & Engineering Sync"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label className="field-label">Topic / Short Description</label>
            <input
              type="text"
              className="field-input"
              placeholder="Key agenda items..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="form-row-2col">
            <div className="field-group">
              <label className="field-label">Host / Speaker</label>
              <select
                className="field-select"
                value={hostId}
                onChange={(e) => setHostId(e.target.value)}
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.fullName} ({u.department})
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Max Participants</label>
              <input
                type="number"
                min={5}
                max={500}
                className="field-input"
                value={maxParticipants}
                onChange={(e) => setMaxParticipants(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="form-row-3col">
            <div className="field-group">
              <label className="field-label">Date</label>
              <input
                type="date"
                className="field-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="field-group">
              <label className="field-label">Start Time</label>
              <input
                type="time"
                className="field-input"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
              />
            </div>
            <div className="field-group">
              <label className="field-label">End Time</label>
              <input
                type="time"
                className="field-input"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
              />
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
              icon={faVideo}
              label="Create Conference"
              variant="primary"
            />
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(deletingConf)}
        onClose={() => setDeletingConf(null)}
        title="Delete Conference"
        subtitle="Confirm removal of this conference session"
        maxWidth="440px"
      >
        {deletingConf && (
          <div className="modal-form-stack">
            <p className="confirm-text">
              Are you sure you want to delete the conference{' '}
              <strong>"{deletingConf.title}"</strong> ({deletingConf.roomCode})?
            </p>
            <div className="modal-footer-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeletingConf(null)}
              >
                Cancel
              </button>
              <IconButton
                icon={faTrashCan}
                label="Delete Conference"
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
