import apiManager from "@/managers/APIManager";
import { OvertimeRequestPayload, OvertimeRequestResponse } from "../types";

const updateOvertimeRequest = async (id: string, data: OvertimeRequestPayload) : Promise<OvertimeRequestResponse> => {
  const { response, error } = await apiManager.patch<OvertimeRequestResponse>(`/api/ot-request/${id}`, data);
  console.log('>>>>>--------url', `/api/ot-request/${id}`)
  if (error) {
    throw error;
  }
  return response?.data || { data: {} as any }  ;
};

export default updateOvertimeRequest;