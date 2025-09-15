import apiManager from "@/managers/APIManager";
import { OvertimeRequest } from "@/types/types";

export const createOvertimeRequest = async (data: OvertimeRequest) => {
  const { response, error } = await apiManager.post('/api/ot-request', data);
  if (error) {
    throw error;
  }
  return response?.data;
};