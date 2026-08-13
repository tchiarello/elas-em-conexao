import type {
  ApiErrorResponse,
  ApiHealthResponse,
} from '@elas-em-conexao/shared';

export async function fetchHealth(): Promise<ApiHealthResponse> {
  const response = await fetch(
    `${import.meta.env?.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'}/health`,
  );
  if (!response.ok) {
    const payload = (await response.json()) as ApiErrorResponse;
    throw new Error(payload.error);
  }

  return (await response.json()) as ApiHealthResponse;
}
