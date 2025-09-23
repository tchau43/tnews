export interface ErrorDetail {
  property: string;
  code: string;
  message: string;
}

export interface ApiErrorResponse {
  timestamp: string; 
  statusCode: number; 
  error: string; 
  errorCode: string; 
  message: string; 
  details: ErrorDetail[]; 
}

export interface DevTokenSuccessResponse {
  token: string; 
}
