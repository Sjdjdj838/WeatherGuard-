import { FormEvent, useState } from 'react';
import { LogIn } from 'lucide-react';
import { useLogin } from '../hooks/useAuth';
import { Button } from './Button';

interface LoginPanelProps {
  onLogin: () => void;
}

export function LoginPanel({ onLogin }: LoginPanelProps) {
  const [email, setEmail] = useState('admin@weatherguard.local');
  const [password, setPassword] = useState('admin12345');
  const login = useLogin(onLogin);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login.mutate({ email, password });
  }

  return (
    <section className="rounded-lg border border-field bg-white p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-ink">Admin login</h2>
        <p className="mt-1 text-sm text-storm">Use the seeded admin to moderate invites.</p>
      </div>

      <form className="grid gap-3" onSubmit={handleSubmit}>
        <input
          className="min-h-10 rounded-md border border-field px-3 outline-none focus:border-signal focus:ring-2 focus:ring-teal-100"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          className="min-h-10 rounded-md border border-field px-3 outline-none focus:border-signal focus:ring-2 focus:ring-teal-100"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        <Button disabled={login.isPending} icon={<LogIn size={16} />}>
          Sign in
        </Button>
      </form>

      {login.isError && <p className="mt-3 text-sm font-medium text-danger">{login.error.message}</p>}
    </section>
  );
}
