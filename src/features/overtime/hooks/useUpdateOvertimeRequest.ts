import { OvertimeRequest } from "@/types/types";
import updateOvertimeRequest from "../apis/updateOvertimeRequest";
import { useMutation } from "@tanstack/react-query";

const useUpdateOvertimeRequest = () => {
    return useMutation({
        mutationFn: async ({ id, data }: { id: string, data: OvertimeRequest }) => {
            const response = await updateOvertimeRequest(id, data);
            return response;
        },
        onSuccess: async () => {
            // toast.success(t('submitSuccess'));
        },
        onError: (error) => {
            // toast.error(t('submitError'));
        },
    });
}

export default useUpdateOvertimeRequest;