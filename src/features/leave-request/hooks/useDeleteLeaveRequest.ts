import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteLeaveRequest } from '../api/deleteLeaveRequest';

export function useDeleteLeaveRequestsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteLeaveRequest(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leaveRequests'] });
    },
  });
}
