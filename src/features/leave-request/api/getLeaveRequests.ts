import type { ILeaveRequest, Status } from '../types/types';

export const getLeaveRequests = async ({
  time,
}: {
  time: string;
}): Promise<ILeaveRequest[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));

  const leaveRequests: ILeaveRequest[] = [
    {
      id: 1,
      status: 'pending',
      duration: 'morning',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 2,
      status: 'pending',
      duration: 'afternoon',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 3,
      status: 'pending',
      duration: 'allDay',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 4,
      status: 'approved',
      duration: 'morning',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 5,
      status: 'approved',
      duration: 'afternoon',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 6,
      status: 'approved',
      duration: 'allDay',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 7,
      status: 'rejected',
      duration: 'morning',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 8,
      status: 'rejected',
      duration: 'afternoon',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
    {
      id: 9,
      status: 'rejected',
      duration: 'allDay',
      startTime: '06/09/2025',
      endTime: '06/09/2025',
      reason:
        'Em xin nghỉ có việc phải về quê ạ Em xin nghỉ có việc phải về quê ạEm xin nghỉ có việc phải về quê ạ',
    },
  ];

  return leaveRequests;
};
