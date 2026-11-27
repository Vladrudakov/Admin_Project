import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarPlus,
  faPenToSquare,
  faTrashCan,
  faClock,
  faLocationDot,
  faNoteSticky,
  faCalendarDay,
  faCheck,
  faMagnifyingGlass,
} from '@fortawesome/free-solid-svg-icons';
import { useApp } from '../context/AppContext';
import { IconButton } from '../components/ui/IconButton';
import { Modal } from '../components/ui/Modal';
import { CalendarEvent, CalendarEventType } from '../types';
import { ROLE_LABELS } from '../data/mockData';
import './CalendarsPage.style.css';

const EVENT_TYPE_LABELS: Record<CalendarEventType, string> = {
  conference: 'Conference',
  meeting: 'Team Meeting',
  workshop: 'Workshop',
  review: 'Review / Sync',
};

export const CalendarsPage: React.FC = () => {
  const {
    users,
    calendarEvents,
    addCalendarEvent,
    updateCalendarEvent,
    deleteCalendarEvent,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialUserId = searchParams.get('userId') || users[0]?.id || '';
  const [selectedUserId, setSelectedUserId] = useState<string>(initialUserId);
  const [userSearch, setUserSearch] = useState('');

  useEffect(() => {
    const queryUser = searchParams.get('userId');
    if (queryUser && users.some((u) => u.id === queryUser)) {
      setSelectedUserId(queryUser);
    } else if (!users.some((u) => u.id === selectedUserId) && users[0]) {
      setSelectedUserId(users[0].id);
    }
  }, [searchParams, users, selectedUserId]);

  const filteredUsersList = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.department.toLowerCase().includes(userSearch.toLowerCase())
  );

  const selectedUser = users.find((u) => u.id === selectedUserId) || users[0];

  const userEvents = calendarEvents
    .filter((evt) => evt.userId === selectedUser?.id)
    .sort((a, b) => `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`));

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-10-30');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('11:00');
  const [type, setType] = useState<CalendarEventType>('meeting');
  const [locationOrLink, setLocationOrLink] = useState('');
  const [notes, setNotes] = useState('');

  const handleSelectUser = (id: string) => {
    setSelectedUserId(id);
    setSearchParams({ userId: id });
  };

  const handleOpenAdd = () => {
    setEditingEvent(null);
    setTitle('');
    setDate('2026-10-30');
    setStartTime('11:00');
    setEndTime('12:00');
    setType('meeting');
    setLocationOrLink('Room CONF-201 / Zoom');
    setNotes('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (evt: CalendarEvent) => {
    setEditingEvent(evt);
    setTitle(evt.title);
    setDate(evt.date);
    setStartTime(evt.startTime);
    setEndTime(evt.endTime);
    setType(evt.type);
    setLocationOrLink(evt.locationOrLink);
    setNotes(evt.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !title.trim()) return;

    if (editingEvent) {
      updateCalendarEvent(editingEvent.id, {
        title: title.trim(),
        date,
        startTime,
        endTime,
        type,
        locationOrLink: locationOrLink.trim() || 'Online',
        notes: notes.trim(),
      });
    } else {
      addCalendarEvent({
        userId: selectedUser.id,
        title: title.trim(),
        date,
        startTime,
        endTime,
        type,
        locationOrLink: locationOrLink.trim() || 'Online',
        notes: notes.trim(),
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="calendars-page-root">
      <div className="calendar-users-panel">
        <div className="panel-header">
          <span className="step-pill">STEP 1</span>
          <h3 className="card-heading">Select a User</h3>
          <p className="card-subheading">
            Click on a participant to open and edit their schedule
          </p>
        </div>

        <div className="user-filter-box">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="filter-icon" />
          <input
            type="text"
            placeholder="Quick search user..."
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
          />
        </div>

        <div className="calendar-user-list">
          {filteredUsersList.map((u) => {
            const count = calendarEvents.filter((e) => e.userId === u.id).length;
            const isSelected = u.id === selectedUser?.id;
            return (
              <button
                key={u.id}
                type="button"
                className={`calendar-user-item ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelectUser(u.id)}
              >
                <div
                  className="user-avatar-circle sm"
                  style={{ backgroundColor: u.avatarColor }}
                >
                  {u.fullName
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div className="cal-user-meta">
                  <div className="cal-user-name">{u.fullName}</div>
                  <div className="cal-user-sub">
                    {ROLE_LABELS[u.role]} · {u.department}
                  </div>
                </div>
                <span className="cal-events-count" title="Number of calendar events">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="calendar-schedule-panel">
        {selectedUser ? (
          <>
            <div className="schedule-header">
              <div className="user-identity">
                <div
                  className="user-avatar-circle lg"
                  style={{ backgroundColor: selectedUser.avatarColor }}
                >
                  {selectedUser.fullName
                    .split(' ')
                    .map((p) => p[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <span className="step-pill">STEP 2 · USER SCHEDULE</span>
                  <h2 className="schedule-user-title">{selectedUser.fullName}</h2>
                  <p className="schedule-user-subtitle">
                    {selectedUser.email} · Scheduled events: {userEvents.length}
                  </p>
                </div>
              </div>

              <IconButton
                icon={faCalendarPlus}
                label="Add Event"
                variant="primary"
                onClick={handleOpenAdd}
              />
            </div>

            {userEvents.length === 0 ? (
              <div className="empty-calendar-box">
                <FontAwesomeIcon icon={faCalendarDay} className="empty-cal-icon" />
                <h4>No events scheduled for this user yet</h4>
                <p>
                  Click the button below to schedule a new conference or meeting in their
                  calendar.
                </p>
                <IconButton
                  icon={faCalendarPlus}
                  label="Create First Event"
                  variant="primary"
                  onClick={handleOpenAdd}
                />
              </div>
            ) : (
              <div className="events-agenda-list">
                {userEvents.map((evt) => (
                  <div key={evt.id} className={`agenda-event-card type-${evt.type}`}>
                    <div className="agenda-time-col">
                      <span className="agenda-date">{evt.date}</span>
                      <span className="agenda-hours">
                        <FontAwesomeIcon icon={faClock} /> {evt.startTime} – {evt.endTime}
                      </span>
                      <span className={`event-type-tag tag-${evt.type}`}>
                        {EVENT_TYPE_LABELS[evt.type]}
                      </span>
                    </div>

                    <div className="agenda-details-col">
                      <h4 className="agenda-event-title">{evt.title}</h4>
                      <div className="agenda-location">
                        <FontAwesomeIcon icon={faLocationDot} />
                        <span>{evt.locationOrLink}</span>
                      </div>
                      {evt.notes && (
                        <div className="agenda-notes">
                          <FontAwesomeIcon icon={faNoteSticky} />
                          <span>{evt.notes}</span>
                        </div>
                      )}
                    </div>

                    <div className="agenda-actions-col">
                      <IconButton
                        icon={faPenToSquare}
                        label="Edit"
                        size="sm"
                        variant="default"
                        onClick={() => handleOpenEdit(evt)}
                      />
                      <IconButton
                        icon={faTrashCan}
                        label="Delete"
                        size="sm"
                        variant="danger"
                        onClick={() => deleteCalendarEvent(evt.id)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="empty-calendar-box">Select a user from the list on the left.</div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEvent ? 'Edit Calendar Event' : 'New User Calendar Event'}
        subtitle={selectedUser ? `Participant: ${selectedUser.fullName}` : ''}
      >
        <form onSubmit={handleSubmit} className="modal-form-stack">
          <div className="field-group">
            <label className="field-label">Event Title</label>
            <input
              type="text"
              className="field-input"
              placeholder="e.g. Technical Release Sync"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-row-2col">
            <div className="field-group">
              <label className="field-label">Event Type</label>
              <select
                className="field-select"
                value={type}
                onChange={(e) => setType(e.target.value as CalendarEventType)}
              >
                <option value="conference">Conference</option>
                <option value="meeting">Team Meeting</option>
                <option value="workshop">Workshop</option>
                <option value="review">Review / Sync</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Location or Room Link</label>
              <input
                type="text"
                className="field-input"
                placeholder="Room CONF-101 / Online"
                value={locationOrLink}
                onChange={(e) => setLocationOrLink(e.target.value)}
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

          <div className="field-group">
            <label className="field-label">Notes</label>
            <textarea
              className="field-textarea"
              rows={3}
              placeholder="Additional notes for the participant..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="modal-footer-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <IconButton
              type="submit"
              icon={faCheck}
              label={editingEvent ? 'Save Changes' : 'Add Event'}
              variant="primary"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
