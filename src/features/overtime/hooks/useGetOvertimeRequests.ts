import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { getOvertimeRequests } from '../apis/getOvertimeRequests';
import type { GetOTRequestsParams } from '../apis/getOvertimeRequests';

export const useGetOvertimeRequests = (params?: GetOTRequestsParams) => {
    // console.log('>>>>>>>>>>>useGetOvertimeRequests', params);
    return useQuery({
        queryKey: ['ot-requests', params],
        queryFn: async () => {
            const response = await getOvertimeRequests(params);
            // console.log('>>>>>>>>>>>useGetOvertimeRequests response', response);
            return response;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });
}
