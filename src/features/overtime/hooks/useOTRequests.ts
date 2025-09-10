import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import type { OTRequest, OTStatus, OTRequestFilters } from '../types';

// Mock data - replace with actual API calls
const mockAllRequests: OTRequest[] = [
  // Pending requests
  {
    id: '1',
    date: '2025-09-06',
    startTime: '08:30 PM',
    endTime: '10:30PM',
    reason: 'Task: EH-6464, EH-6465, EH-6566',
    status: 'pending',
    createdAt: '2025-09-06T20:30:00Z',
  },
  {
    id: '2',
    date: '2025-09-06',
    startTime: '08:30 PM',
    endTime: '10:30PM',
    reason: 'Work from home do thời tiết',
    status: 'pending',
    createdAt: '2025-09-06T20:30:00Z',
  },
  {
    id: '3',
    date: '2025-09-06',
    startTime: '08:30 PM',
    endTime: '10:30PM',
    reason: 'Remote buổi sáng do đường đến công ty bị ngập',
    status: 'pending',
    createdAt: '2025-09-06T20:30:00Z',
  },

  // Approved requests
  {
    id: '4',
    date: '2025-09-05',
    startTime: '07:00 PM',
    endTime: '09:00PM',
    reason: 'Complete urgent client work',
    status: 'approved',
    createdAt: '2025-09-05T19:00:00Z',
    approvedBy: 'Ramsey Nguyen',
    reviewedAt: '2025-09-05T19:30:00Z',
  },
  {
    id: '5',
    date: '2025-09-04',
    startTime: '06:00 PM',
    endTime: '08:00PM',
    reason: 'Emergency deployment fix',
    status: 'approved',
    createdAt: '2025-09-04T18:00:00Z',
    approvedBy: 'John Smith',
    reviewedAt: '2025-09-04T18:30:00Z',
  },

  // Rejected requests
  {
    id: '6',
    date: '2025-09-03',
    startTime: '09:00 PM',
    endTime: '11:00PM',
    reason: 'Em xin nghỉ có việc phải về quê ạ',
    status: 'rejected',
    createdAt: '2025-09-03T21:00:00Z',
    rejectedBy: 'Ramsey Nguyen',
    reviewedAt: '2025-09-03T21:30:00Z',
  },
  {
    id: '7',
    date: '2025-09-02',
    startTime: '08:00 PM',
    endTime: '10:00PM',
    reason: 'Cần thời gian để hoàn thành project urgent',
    status: 'rejected',
    createdAt: '2025-09-02T20:00:00Z',
    rejectedBy: 'John Smith',
    reviewedAt: '2025-09-02T20:30:00Z',
  },
];

interface UseOTRequestsProps {
  initialStatus?: OTStatus;
}

export function useOTRequests({
  initialStatus = 'pending',
}: UseOTRequestsProps = {}) {
  const [requests, setRequests] = useState<OTRequest[]>(mockAllRequests);
  const [selectedStatus, setSelectedStatus] = useState<OTStatus>(initialStatus);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<OTRequestFilters>({
    status: initialStatus,
    month: 'current', // This month
  });

  // Filter requests based on selected status
  const filteredRequests = requests.filter(
    request => request.status === selectedStatus,
  );

  // Handle status filter change
  const handleStatusChange = useCallback((status: OTStatus) => {
    setSelectedStatus(status);
    setFilters(prev => ({ ...prev, status }));
  }, []);

  // Handle edit request
  const handleEditRequest = useCallback((item: OTRequest) => {
    // In real app, navigate to edit screen
    console.log('Edit request:', item.id);
    // router.push(`/(internal)/overtime/otRequest?id=${item.id}`);
  }, []);

  // Handle delete request
  const handleDeleteRequest = useCallback((item: OTRequest) => {
    Alert.alert(
      'Delete Request',
      'Are you sure you want to delete this overtime request?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setRequests(prev => prev.filter(req => req.id !== item.id));
          },
        },
      ],
    );
  }, []);

  // Fetch requests (mock API call)
  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // In real app, this would be an actual API call
      // const response = await api.getOTRequests(filters);
      // setRequests(response.data);

      setRequests(mockAllRequests);
    } catch (error) {
      console.error('Error fetching OT requests:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Refresh data
  const refreshRequests = useCallback(() => {
    fetchRequests();
  }, [fetchRequests]);

  // Get statistics for each status
  const getStatusStats = useCallback(() => {
    const stats = {
      pending: requests.filter(r => r.status === 'pending').length,
      approved: requests.filter(r => r.status === 'approved').length,
      rejected: requests.filter(r => r.status === 'rejected').length,
    };
    return stats;
  }, [requests]);

  // Initial fetch
  useEffect(() => {
    fetchRequests();
  }, []);

  return {
    // Data
    requests: filteredRequests,
    allRequests: requests,
    selectedStatus,
    loading,

    // Actions
    handleStatusChange,
    handleEditRequest,
    handleDeleteRequest,
    refreshRequests,

    // Utilities
    getStatusStats,
    isEmpty: filteredRequests.length === 0,

    // Additional state
    isInitialLoading: loading && requests.length === 0,
    isRefreshing: loading && requests.length > 0,
  };
}
