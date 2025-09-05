import { useQuery } from '@tanstack/react-query';
import { listNotificationSections } from '@/features/home/api/notification.api';

export const useNotificationSections = () => {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: () => listNotificationSections({ page: 1, pageSize: 50 }),
  });
};
