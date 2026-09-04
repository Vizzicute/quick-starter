interface ApiClientConfig {
  baseUrl: string;
  getToken?: () => string | undefined;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export class ApiClient {
  constructor(private config: ApiClientConfig) {}

  async request<TResponse>(
    path: string,
    options: RequestInit = {},
  ): Promise<TResponse> {
    const token = this.config.getToken?.();

    const isFormData =
      typeof FormData !== "undefined" && options.body instanceof FormData;

    const response = await fetch(`${this.config.baseUrl}${path}`, {
      credentials: "include",
      ...options,
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      throw new ApiError(
        response.status,
        errorBody?.message ?? response.statusText,
      );
    }

      const contentLength = response.headers.get('content-length');
      if (contentLength && parseInt(contentLength) === 0 || response.status === 204) {
        return {} as TResponse;
      }

      const text = await response.text();
      if (!text || text.trim() === '') {
          return {} as TResponse;
      }

      try {
          return JSON.parse(text) as TResponse;
      } catch (error) {
          console.error('Failed to parse JSON response:', text);
          throw new ApiError(response.status, 'Failed to parse JSON response');
      }
  }
}
