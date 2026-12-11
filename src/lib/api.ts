const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/+$/, '');

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const path = endpoint.startsWith('/')
    ? endpoint
    : `/${endpoint}`;

  const headers = new Headers(options.headers);

  headers.set('Accept', 'application/json');

  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has('Content-Type')
  ) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      credentials: 'include',
    });
  } catch (error) {
    if (options.signal?.aborted) throw error;
    throw new ApiError('Unable to connect to the server.', 0);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      data?.message || 'Something went wrong.',
      response.status,
    );
  }

  if (data === null) {
    throw new ApiError('Invalid server response.', response.status);
  }

  return data as T;
}

export interface HealthResponse {
  success: boolean;
  service: string;
  status: string;
  version: string;
  timestamp: string;
  uptime: number;
}

export function checkApiHealth() {
  return apiRequest<HealthResponse>('/health');
}