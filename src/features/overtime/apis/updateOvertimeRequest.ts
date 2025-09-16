import apiManager from "@/managers/APIManager";
import { OvertimeRequest } from "@/types/types";

const updateOvertimeRequest = async (id: string, data: OvertimeRequest) => {
  const { response, error } = await apiManager.put(`/api/ot-request/${id}`, data);
  if (error) {
    throw error;
  }
  return response;
};

export default updateOvertimeRequest;