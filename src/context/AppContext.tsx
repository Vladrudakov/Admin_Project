import React, { createContext, useContext, useState } from 'react';
import {
  ActivityLog,
  AdminProfile,
  CalendarEvent,
  Conference,
  PermissionKey,
  User,
  UserRole,
} from '../types';
import {
  INITIAL_ACTIVITY_LOGS,
  INITIAL_ADMIN_PROFILE,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_CONFERENCES,
  INITIAL_USERS,
  ROLE_DEFAULT_PERMISSIONS,
  ROLE_LABELS,
} from '../data/mockData';

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'danger';
}

interface AppContextType {
  isAuthenticated: boolean;
  adminProfile: AdminProfile;
  users: User[];
  conferences: Conference[];
  calendarEvents: CalendarEvent[];
  activityLogs: ActivityLog[];
  toast: ToastMessage | null;
  login: (email: string, password?: string) => void;
  logout: () => void;
  updateAdminProfile: (updated: Partial<AdminProfile>) => void;
  deleteOwnAccount: () => void;
  createUser: (data: {
    fullName: string;
    email: string;
    department: string;
    role: UserRole;
  }) => void;
  deleteUser: (userId: string) => void;
  toggleUserBlock: (userId: string) => void;
  updateUserPermissions: (
    userId: string,
    role: UserRole,
    permissions: PermissionKey[]
  ) => void;
  createConference: (
    data: Omit<Conference, 'id' | 'participantsCount' | 'status' | 'roomCode'>
  ) => void;
  deleteConference: (conferenceId: string) => void;
  addCalendarEvent: (data: Omit<CalendarEvent, 'id'>) => void;
  updateCalendarEvent: (
    eventId: string,
    data: Partial<Omit<CalendarEvent, 'id'>>
  ) => void;
  deleteCalendarEvent: (eventId: string) => void;
  showToast: (text: string, type?: 'success' | 'info' | 'danger') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const AVATAR_COLORS = ['#0071e3', '#5856d6', '#34c759', '#af52de', '#00c7be', '#ff9500'];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [adminProfile, setAdminProfile] = useState<AdminProfile>(INITIAL_ADMIN_PROFILE);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [conferences, setConferences] = useState<Conference[]>(INITIAL_CONFERENCES);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(
    INITIAL_CALENDAR_EVENTS
  );
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (text: string, type: 'success' | 'info' | 'danger' = 'success') => {
    const id = String(Date.now());
    setToast({ id, text, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const pushLog = (
    action: string,
    target: string,
    category: ActivityLog['category']
  ) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      action,
      target,
      category,
      timestamp: 'Just now',
    };
    setActivityLogs((prev) => [newLog, ...prev.slice(0, 14)]);
  };

  const login = (email: string) => {
    setIsAuthenticated(true);
    if (email.trim()) {
      setAdminProfile((prev) => ({
        ...prev,
        email: email.trim(),
        lastLogin: 'Just now',
      }));
    }
    showToast('Signed in successfully', 'success');
  };

  const logout = () => {
    setIsAuthenticated(false);
    showToast('Signed out of session', 'info');
  };

  const updateAdminProfile = (updated: Partial<AdminProfile>) => {
    setAdminProfile((prev) => ({ ...prev, ...updated }));
    pushLog('Updated personal admin profile', adminProfile.fullName, 'profile');
    showToast('Personal profile saved', 'success');
  };

  const deleteOwnAccount = () => {
    setIsAuthenticated(false);
    showToast('Your administrator account has been deleted', 'danger');
  };

  const createUser = (data: {
    fullName: string;
    email: string;
    department: string;
    role: UserRole;
  }) => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      department: data.department,
      role: data.role,
      status: 'active',
      permissions: ROLE_DEFAULT_PERMISSIONS[data.role],
      avatarColor: AVATAR_COLORS[users.length % AVATAR_COLORS.length],
      createdAt: new Date().toISOString().slice(0, 10),
      lastActive: 'Just created',
    };
    setUsers((prev) => [newUser, ...prev]);
    pushLog(
      'Created new user',
      `${newUser.fullName} (${ROLE_LABELS[newUser.role]})`,
      'user'
    );
    showToast(`User ${newUser.fullName} created`, 'success');
  };

  const deleteUser = (userId: string) => {
    const target = users.find((u) => u.id === userId);
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setCalendarEvents((prev) => prev.filter((e) => e.userId !== userId));
    if (target) {
      pushLog('Deleted user account', `${target.fullName} (${target.email})`, 'user');
      showToast(`Account ${target.fullName} deleted`, 'danger');
    }
  };

  const toggleUserBlock = (userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    const nextStatus = target.status === 'active' ? 'blocked' : 'active';
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
    );
    pushLog(
      nextStatus === 'blocked' ? 'Blocked user account' : 'Unblocked user account',
      `${target.fullName} (${target.email})`,
      'user'
    );
    showToast(
      nextStatus === 'blocked'
        ? `User ${target.fullName} has been blocked`
        : `User ${target.fullName} has been unblocked`,
      nextStatus === 'blocked' ? 'danger' : 'success'
    );
  };

  const updateUserPermissions = (
    userId: string,
    role: UserRole,
    permissions: PermissionKey[]
  ) => {
    const target = users.find((u) => u.id === userId);
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role, permissions } : u))
    );
    if (target) {
      pushLog(
        `Updated role & permissions (${ROLE_LABELS[role]})`,
        `${target.fullName} — permissions: ${permissions.length}`,
        'permission'
      );
      showToast(`Permissions updated for ${target.fullName}`, 'success');
    }
  };

  const createConference = (
    data: Omit<Conference, 'id' | 'participantsCount' | 'status' | 'roomCode'>
  ) => {
    const randomCode = `CONF-${Math.floor(100 + Math.random() * 900)}`;
    const newConf: Conference = {
      ...data,
      id: `conf-${Date.now()}`,
      roomCode: randomCode,
      participantsCount: 1,
      status: 'scheduled',
    };
    setConferences((prev) => [newConf, ...prev]);
    pushLog(
      'Created conference',
      `${newConf.title} (${newConf.roomCode})`,
      'conference'
    );
    showToast(`Conference "${newConf.title}" created`, 'success');
  };

  const deleteConference = (conferenceId: string) => {
    const target = conferences.find((c) => c.id === conferenceId);
    setConferences((prev) => prev.filter((c) => c.id !== conferenceId));
    if (target) {
      pushLog(
        'Deleted conference',
        `${target.title} (${target.roomCode})`,
        'conference'
      );
      showToast(`Conference "${target.title}" deleted`, 'danger');
    }
  };

  const addCalendarEvent = (data: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...data,
      id: `evt-${Date.now()}`,
    };
    setCalendarEvents((prev) => [...prev, newEvent]);
    const owner = users.find((u) => u.id === data.userId);
    pushLog(
      'Added event to user calendar',
      `${owner?.fullName || 'User'}: "${data.title}"`,
      'calendar'
    );
    showToast('Event added to user calendar', 'success');
  };

  const updateCalendarEvent = (
    eventId: string,
    data: Partial<Omit<CalendarEvent, 'id'>>
  ) => {
    setCalendarEvents((prev) =>
      prev.map((evt) => (evt.id === eventId ? { ...evt, ...data } : evt))
    );
    pushLog('Edited calendar event', data.title || eventId, 'calendar');
    showToast('Calendar changes saved', 'success');
  };

  const deleteCalendarEvent = (eventId: string) => {
    const target = calendarEvents.find((e) => e.id === eventId);
    setCalendarEvents((prev) => prev.filter((e) => e.id !== eventId));
    if (target) {
      pushLog('Removed event from calendar', target.title, 'calendar');
      showToast('Event removed from calendar', 'danger');
    }
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        adminProfile,
        users,
        conferences,
        calendarEvents,
        activityLogs,
        toast,
        login,
        logout,
        updateAdminProfile,
        deleteOwnAccount,
        createUser,
        deleteUser,
        toggleUserBlock,
        updateUserPermissions,
        createConference,
        deleteConference,
        addCalendarEvent,
        updateCalendarEvent,
        deleteCalendarEvent,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
