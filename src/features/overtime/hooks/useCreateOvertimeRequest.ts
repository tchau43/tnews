import { useMutation } from "@tanstack/react-query";
import { createOvertimeRequest } from "../apis/createOvertimeRequest";
import { OvertimeRequestPayload } from "../types";
import { useTranslation } from "react-i18next";

export const useCreateOvertimeRequest = () => {
    const { t } = useTranslation('overtime');
    
    return useMutation({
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
