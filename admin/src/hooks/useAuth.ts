import { useMutation } from '@tanstack/react-query';
import { api, clearToken, setToken } from '../lib/api';

export function useLogin(onSuccess: () => void) {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      api.login(email, password),
    onSuccess: (data) => {
      setToken(data.accessToken);
      onSuccess();
    },
  });
}

export function logout() {
  clearToken();
}
