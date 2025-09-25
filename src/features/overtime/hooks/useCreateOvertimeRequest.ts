import { useMutation } from "@tanstack/react-query";
import { createOvertimeRequest } from "../apis/createOvertimeRequest";
import type { OvertimeRequestPayload, OvertimeRequestResponse } from "../types";

export const useCreateOvertimeRequest = () => {
    
    return useMutation<OvertimeRequestResponse, unknown, OvertimeRequestPayload>({
        mutationFn: async (data: OvertimeRequestPayload) => {
            // console.log('mutationFn', data)
            const response = await createOvertimeRequest(data);
            return response;
        },
        onSuccess: async () => {
        },
        onError: (error: any) => {
            // console.log('>>>>>error', error)
        },
    });
}
