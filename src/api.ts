import type { BondCalculationRequest, BondCalculationResponse } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export class ApiError extends Error {
  status?: number;
  
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch {
        // If we can't parse error response, use default message
      }
      throw new ApiError(errorMessage, response.status);
    }

    return await response.json() as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    if (error instanceof TypeError) {
      throw new ApiError('Network error. Please check your connection.');
    }
    
    throw new ApiError('An unexpected error occurred.');
  }
}

export const bondApi = {
  calculate: (data: BondCalculationRequest): Promise<BondCalculationResponse> =>
    apiRequest<BondCalculationResponse>('/bond/calculate', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
