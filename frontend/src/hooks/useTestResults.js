import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { runTest, getRunResults } from '../services/api';

export function useRunTest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: runTest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
    },
  });
}

export function useRunResults(runId) {
  return useQuery({
    queryKey: ['runResults', runId],
    queryFn: () => getRunResults(runId),
    enabled: !!runId,
  });
}
