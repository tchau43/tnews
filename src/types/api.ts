export type APIGenericResponseData<T> = {
  success: boolean;
  message: string;
  data?: T;
  pagination?: Pagination;
  statusCode?: number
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

export type Pagination = {
  limit: number;
  afterCursor: string | null;
  beforeCursor: string | null;
  totalRecords: number;
}

export interface SearchParams {
  afterCursor?: string;
  beforeCursor?: string;
  limit?: number;
  q?: string;
  sortBy?: string;
  order?: string;
  source?: string;
}
