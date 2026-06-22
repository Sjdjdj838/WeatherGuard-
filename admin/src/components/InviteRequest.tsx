import { FormEvent, useState } from 'react';
import { Send } from 'lucide-react';
import { useRequestInvite } from '../hooks/useInvites';
import { Button } from './Button';

export function InviteRequest() {
  const [email, setEmail] = useState('');
  const requestInvite = useRequestInvite();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    requestInvite.mutate(email, {
      onSuccess: () => setEmail(''),
    });
  }

  return (
    <section className="rounded-lg border border-field bg-white p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-ink">Request access</h2>
        <p className="mt-1 text-sm text-storm">Submit a user email for admin approval.</p>
      </div>

      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
        <input
          className="min-h-10 flex-1 rounded-md border border-field px-3 outline-none focus:border-signal focus:ring-2 focus:ring-teal-100"
          type="email"
          value={email}
          placeholder="user@example.com"
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Button disabled={requestInvite.isPending} icon={<Send size={16} />}>
          Request
        </Button>
      </form>

      {requestInvite.isSuccess && (
        <p className="mt-3 text-sm font-medium text-signal">Invite request submitted.</p>
      )}
      {requestInvite.isError && (
        <p className="mt-3 text-sm font-medium text-danger">{requestInvite.error.message}</p>
      )}
    </section>
  );
}
