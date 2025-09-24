import { useMutation } from '@tanstack/react-query';
import { createLeaveRequest } from '../api/createLeaveRequests';
import type { CreateLeaveRequestForm } from '../types/schema';
import type { LeaveRequest } from '../types';

export function useCreateLeaveRequestMutation() {
  return useMutation<LeaveRequest, Error, CreateLeaveRequestForm>({
    mutationKey: ['leave-request', 'create'],
    mutationFn: createLeaveRequest,
  });
}
