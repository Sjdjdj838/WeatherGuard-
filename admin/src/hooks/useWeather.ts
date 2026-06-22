import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';

export function useAlerts(enabled: boolean) {
  return useQuery({
    queryKey: ['alerts'],
    queryFn: api.listAlerts,
    enabled,
  });
}

export function useTriggerWeatherCheck() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.triggerWeatherCheck,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['alerts'] });
    },
  });
}
