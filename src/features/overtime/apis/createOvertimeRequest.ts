import apiManager from "@/managers/APIManager";
import { OvertimeRequestPayload, OvertimeRequestResponse } from "../types";

export const createOvertimeRequest = async (data: OvertimeRequestPayload): Promise<OvertimeRequestResponse> => {
  const { response, error } = await apiManager.post<OvertimeRequestResponse>('/api/ot-request', data);
  if (error) {
    throw error;
  }
  return response?.data || { data: {} as any };
};