import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { InviteStatus } from '../types';

export function useUsers(status: InviteStatus) {
  return useQuery({
    queryKey: ['users', status],
    queryFn: () => api.listUsers(status),
  });
}

export function useRequestInvite() {
  return useMutation({
    mutationFn: (email: string) => api.requestInvite(email),
  });
}

export function useUpdateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'approved' | 'rejected' }) =>
      api.updateUserStatus(id, status),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['users'] }),
        queryClient.invalidateQueries({ queryKey: ['alerts'] }),
      ]);
    },
  });
}
