import { useMutation } from "@tanstack/react-query";
import { createOvertimeRequest } from "../apis/createOvertimeRequest";
import { OvertimeRequest } from "@/types/types";
import { useTranslation } from "react-i18next";
import toast from "@/utils/toast";

export const useCreateOvertimeRequest = () => {
    const {t} = useTranslation('overtime');
    return useMutation({
        mutationFn: async (data: OvertimeRequest) => {
            const response = await createOvertimeRequest(data);
            return response;
        },
        onSuccess: async () => {
            toast.success(t('submitSuccess'));
        },
        onError: () => {
            toast.error(t('submitError'));
        },
    });
}
