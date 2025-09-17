import { OvertimeRequestPayload } from "../types";
import updateOvertimeRequest from "../apis/updateOvertimeRequest";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

const useUpdateOvertimeRequest = () => {
    const { t } = useTranslation('overtime');
    
    return useMutation({
        mutationFn: async ({ id, data }: { id: string, data: OvertimeRequestPayload }) => {
            console.log('>>>>>--------updateOvertimeRequest', id, data)
            const response = await updateOvertimeRequest(id, data);
            return response;
        },
        onSuccess: async () => {
        },
        onError: (error: any) => {
            // console.log('>>>>>error', error)
            const errorMessage = error?.message || t('submitError');
        },
    });
}

export default useUpdateOvertimeRequest;