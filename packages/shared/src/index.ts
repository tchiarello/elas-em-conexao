export type ApiHealthResponse = {
  status: 'ok';
  service: string;
  timestamp: string;
};

export type ApiErrorResponse = {
  error: string;
  status: number;
};

export function healthCheckResponse(service: string): ApiHealthResponse {
  return {
    status: 'ok',
    service,
    timestamp: new Date().toISOString(),
  };
}

export function createApiError(
  message: string,
  status: number,
): ApiErrorResponse {
  return {
    error: message,
    status,
  };
}
