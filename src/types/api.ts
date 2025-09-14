export type APIGenericResponseData<T> = {
  success: boolean;
  message: string;
  data?: T;
};

export type APIGenericResponse<T> = {
  error?: any;
  response?: APIGenericResponseData<T>;
};