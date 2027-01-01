import { useMutation, useQuery } from '@tanstack/react-query';
import { getHttpClient } from '../api/client';

export interface UserMatch {
  referenceId: string;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
}

/** Desde cuántos caracteres busca el BFF. */
export const SEARCH_MIN = 2;
export const SEARCH_SIZE = 10;

export function useUserSearch(search: string) {
  return useQuery({
    queryKey: ['operations', 'users', search],
    queryFn: ({ signal }) =>
      getHttpClient().get<{ data: UserMatch[] }>('/users', {
        query: { search, size: SEARCH_SIZE },
        signal,
      }),
    enabled: search.length >= SEARCH_MIN,
    retry: false,
  });
}

export function useResetMfa(referenceId: string) {
  return useMutation({
    mutationFn: (reason: string) =>
      getHttpClient().post<undefined>(`/users/${encodeURIComponent(referenceId)}/mfa/reset`, {
        reason,
      }),
  });
}
