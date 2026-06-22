import { Check, X } from 'lucide-react';
import { useUpdateStatus, useUsers } from '../hooks/useInvites';
import { InviteStatus } from '../types';
import { Button } from './Button';

interface UserTableProps {
  status: InviteStatus;
  title: string;
}

export function UserTable({ status, title }: UserTableProps) {
  const users = useUsers(status);
  const updateStatus = useUpdateStatus();

  return (
    <section className="rounded-lg border border-field bg-white">
      <div className="flex items-center justify-between border-b border-field px-5 py-4">
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-storm">
          {users.data?.length ?? 0}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wide text-storm">
            <tr>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Requested</th>
              <th className="px-5 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.data?.map((user) => (
              <tr className="border-t border-field" key={user.id}>
                <td className="px-5 py-3 font-medium text-ink">{user.email}</td>
                <td className="px-5 py-3 capitalize text-storm">{user.role}</td>
                <td className="px-5 py-3 text-storm">{new Date(user.createdAt).toLocaleString()}</td>
                <td className="px-5 py-3">
                  {status === 'pending' ? (
                    <div className="flex gap-2">
                      <Button
                        disabled={updateStatus.isPending}
                        icon={<Check size={16} />}
                        onClick={() => updateStatus.mutate({ id: user.id, status: 'approved' })}
                      >
                        Approve
                      </Button>
                      <Button
                        disabled={updateStatus.isPending}
                        icon={<X size={16} />}
                        variant="secondary"
                        onClick={() => updateStatus.mutate({ id: user.id, status: 'rejected' })}
                      >
                        Reject
                      </Button>
                    </div>
                  ) : (
                    <span className="font-semibold capitalize text-signal">{user.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.isLoading && <p className="px-5 py-4 text-sm text-storm">Loading users...</p>}
      {users.isError && <p className="px-5 py-4 text-sm font-medium text-danger">{users.error.message}</p>}
      {users.data?.length === 0 && <p className="px-5 py-4 text-sm text-storm">No users in this status.</p>}
    </section>
  );
}
