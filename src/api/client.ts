import { MockApiResponse, mockServer } from './mock/mockServer';

/**
 * Centralized REST API client preserving standard GET/POST semantics
 * and HTTP status codes (200, 201, 400, 404, 409, 503).
 */
export const apiClient = {
  async get<T>(
    endpoint: string,
    params?: Record<string, string>,
  ): Promise<MockApiResponse<T>> {
    return mockServer.handleGet<T>(endpoint, params);
  },

  async post<T, B = unknown>(
    endpoint: string,
    body: B,
  ): Promise<MockApiResponse<T>> {
    return mockServer.handlePost<T, B>(endpoint, body);
  },
};
