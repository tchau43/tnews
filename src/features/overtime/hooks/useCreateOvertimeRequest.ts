import { useMutation } from "@tanstack/react-query";
import { createOvertimeRequest } from "../apis/createOvertimeRequest";
import type { OvertimeRequestPayload, OvertimeRequestResponse } from "../types";

export const useCreateOvertimeRequest = () => {
    
    return useMutation<OvertimeRequestResponse, unknown, OvertimeRequestPayload>({
        mutationKey: ['overtime', 'create'],
        mutationFn: async (data: OvertimeRequestPayload) => {
            // console.log('mutationFn', data)
            const response = await createOvertimeRequest(data);
            return response;
        },
        // onSuccess: async () => {
        // },
        onError: (error: unknown) => {
            console.log('>>>>>>>>>>Create Overtime Request Error', error);
        },
    });
}
