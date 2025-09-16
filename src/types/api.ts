export type APIGenericResponseData<T> = {
  success: boolean;
  message: string;
  data?: T;
};

export type APIGenericResponse<T> = {
  error?: any;
  response?: APIGenericResponseData<T>;
};

export interface User {
  id: string;
  createdAt: string;
  updatedAt: string;
  discordId: string | null;
  email: string;
  name: string;
  phone: string | null;
}

export interface SearchParams {
  afterCursor?: string;
  beforeCursor?: string;
  limit?: number;
  q?: string;
  sortBy?: string;
  order?: string;
}
