export type InviteStatus = 'pending' | 'approved' | 'rejected';
export type UserRole = 'admin' | 'user';
export type AlertSeverity = 'info' | 'watch' | 'warning';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  status: InviteStatus;
  createdAt: string;
  updatedAt: string;
}

export interface WeatherAlert {
  id: string;
  city: string;
  condition: string;
  severity: AlertSeverity;
  message: string;
  userId: string;
  user: User;
  createdAt: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}
