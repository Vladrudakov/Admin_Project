export type UserRole = 'admin' | 'moderator' | 'speaker' | 'participant';

export type UserStatus = 'active' | 'blocked';

export type PermissionKey =
  | 'create_conferences'
  | 'delete_conferences'
  | 'manage_users'
  | 'edit_calendars'
  | 'moderate_chat'
  | 'record_sessions';

export interface PermissionMeta {
  key: PermissionKey;
  label: string;
  description: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  department: string;
  role: UserRole;
  status: UserStatus;
  permissions: PermissionKey[];
  avatarColor: string;
  createdAt: string;
  lastActive: string;
}

export type ConferenceStatus = 'scheduled' | 'live' | 'completed';

export interface Conference {
  id: string;
  title: string;
  topic: string;
  hostId: string;
  hostName: string;
  date: string;
  startTime: string;
  endTime: string;
  roomCode: string;
  participantsCount: number;
  maxParticipants: number;
  status: ConferenceStatus;
}

export type CalendarEventType = 'conference' | 'meeting' | 'workshop' | 'review';

export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  type: CalendarEventType;
  locationOrLink: string;
  notes?: string;
}

export interface AdminProfile {
  id: string;
  fullName: string;
  email: string;
  title: string;
  department: string;
  phone: string;
  bio: string;
  lastLogin: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  target: string;
  category: 'user' | 'permission' | 'conference' | 'calendar' | 'profile';
  timestamp: string;
}

