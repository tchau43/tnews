import { useQuery } from "@tanstack/react-query";
import { getOvertimeRequests, GetOTRequestsParams } from "../apis/getOvertimeRequests";

export const useGetOvertimeRequests = (params?: GetOTRequestsParams) => {
    return useQuery({
        queryKey: ['ot-requests', params],
        queryFn: async () => {
            const response = await getOvertimeRequests(params);
            return response;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });
}
