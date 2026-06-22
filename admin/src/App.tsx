import { useState } from 'react';
import { ShieldCheck, LogOut } from 'lucide-react';
import { AlertsPanel } from './components/AlertsPanel';
import { Button } from './components/Button';
import { InviteRequest } from './components/InviteRequest';
import { LoginPanel } from './components/LoginPanel';
import { UserTable } from './components/UserTable';
import { getToken } from './lib/api';
import { logout } from './hooks/useAuth';

export function App() {
  const [isAuthed, setIsAuthed] = useState(Boolean(getToken()));

  function handleLogout() {
    logout();
    setIsAuthed(false);
  }

  return (
    <main className="min-h-screen bg-mist">
      <header className="border-b border-field bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-signal p-2 text-white">
              <ShieldCheck size={22} />
            </span>
            <div>
              <h1 className="text-2xl font-bold text-ink">WeatherGuard Admin</h1>
              <p className="text-sm text-storm">Invitation approvals and weather alert checks</p>
            </div>
          </div>
          {isAuthed && (
            <Button icon={<LogOut size={16} />} variant="secondary" onClick={handleLogout}>
              Sign out
            </Button>
          )}
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <InviteRequest />
          {!isAuthed && <LoginPanel onLogin={() => setIsAuthed(true)} />}
        </div>

        {isAuthed ? (
          <>
            <div className="grid gap-6">
              <UserTable status="pending" title="Pending users" />
              <UserTable status="approved" title="Approved users" />
            </div>
            <AlertsPanel enabled={isAuthed} />
          </>
        ) : (
          <section className="rounded-lg border border-field bg-white p-5 text-sm text-storm">
            Sign in to view pending requests, approve users, and trigger weather alerts.
          </section>
        )}
      </div>
    </main>
  );
}
