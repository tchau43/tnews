import { useMutation } from "@tanstack/react-query";
import { createOvertimeRequest } from "../apis/createOvertimeRequest";
import { OvertimeRequest } from "@/types/types";

export const useCreateOvertimeRequest = () => {
    // console.log('useCreateOvertimeRequest')
    return useMutation({
        mutationFn: async (data: OvertimeRequest) => {
            console.log('mutationFn', data)
            const response = await createOvertimeRequest(data);
            // console.log('response', response)
            return response;
        },
        onSuccess: async () => {
            // console.log('>>>>>onSuccess')
            // toast.success(t('submitSuccess'));
        },
        onError: (error) => {
            // console.log('>>>>>error', error)
            // toast.error(t('submitError'));
        },
    });
}
