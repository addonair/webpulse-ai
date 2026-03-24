import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSites, addSite, deleteSite } from '../services/api';

export function useSites() {
  return useQuery({
    queryKey: ['sites'],
    queryFn: getSites,
  });
}

export function useAddSite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addSite,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sites'] }),
  });
}

export function useDeleteSite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSite,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sites'] }),
  });
}
