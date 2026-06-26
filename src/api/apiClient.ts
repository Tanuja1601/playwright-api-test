import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string
  ) {}

  get(path: string, headers: Record<string, string> = {}): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}${path}`, { headers });
  }

  post<TBody>(
    path: string,
    body: TBody,
    headers: Record<string, string> = {}
  ): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      data: body,
    });
  }

  put<TBody>(
    path: string,
    body: TBody,
    headers: Record<string, string> = {}
  ): Promise<APIResponse> {
    return this.request.put(`${this.baseUrl}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      data: body,
    });
  }

  delete(path: string, headers: Record<string, string> = {}): Promise<APIResponse> {
    return this.request.delete(`${this.baseUrl}${path}`, { headers });
  }
}
