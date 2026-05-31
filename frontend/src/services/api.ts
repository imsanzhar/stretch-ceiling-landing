import type {
  ApiError,
  CalculateRequest,
  CalculateResponse,
  LeadRequest,
  LeadResponse,
} from '@/types';

const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

class ApiClientError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
  }
}

function parseErrorMessage(payload: ApiError, fallback: string): string {
  if (typeof payload.detail === 'string') {
    return payload.detail;
  }

  if (Array.isArray(payload.detail) && payload.detail.length > 0) {
    return payload.detail.map((item) => item.msg).join(', ');
  }

  return fallback;
}

async function request<T>(path: string, options: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = 'Something went wrong. Please try again.';
    try {
      const payload = (await response.json()) as ApiError;
      message = parseErrorMessage(payload, message);
    } catch {
      // Keep default message when response body is not JSON.
    }
    throw new ApiClientError(message, response.status);
  }

  return response.json() as Promise<T>;
}

export async function calculatePrice(payload: CalculateRequest): Promise<CalculateResponse> {
  return request<CalculateResponse>('/calculate', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitLead(payload: LeadRequest): Promise<LeadResponse> {
  return request<LeadResponse>('/lead', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export { ApiClientError };
