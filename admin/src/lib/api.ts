import { InviteStatus, LoginResponse, User, WeatherAlert } from '../types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const TOKEN_KEY = 'weatherguard_token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');

  const token = getToken();
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(body?.message ?? 'Request failed');
  }

  return response.json() as Promise<T>;
}

export const api = {
  requestInvite(email: string) {
    return request<User>('/invites/request', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },
  login(email: string, password: string) {
    return request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
  listUsers(status?: InviteStatus) {
    const query = status ? `?status=${status}` : '';
    return request<User[]>(`/users${query}`);
  },
  updateUserStatus(id: string, status: 'approved' | 'rejected') {
    return request<User>(`/users/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
  listAlerts() {
    return request<WeatherAlert[]>('/weather/alerts');
  },
  triggerWeatherCheck() {
    return request<WeatherAlert[]>('/weather/trigger', {
      method: 'POST',
      body: JSON.stringify({}),
    });
  },
};
