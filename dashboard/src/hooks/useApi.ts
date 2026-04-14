import { useQuery, type UseQueryOptions } from '@tanstack/react-query';

/** Wrapper conveniente sobre useQuery que mantem chaves de cache consistentes. */
export function useApi<T>(
  key: readonly unknown[],
  fetcher: () => Promise<T>,
  options?: Omit<UseQueryOptions<T, Error, T, readonly unknown[]>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({ queryKey: key, queryFn: fetcher, ...options });
}
