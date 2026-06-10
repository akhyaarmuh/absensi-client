export type ErrorData422 = Record<string, { errors: string[] }>;

export type SearchResponse<T> = {
  data: T[];
  paging: {
    total_item: number;
    total_page: number;
    page: number;
  };
};

export class APIError extends Error {
  status: number;
  data: ErrorData422 = {};

  constructor(status: number, body: { error: string | { properties: ErrorData422 } }) {
    super(typeof body.error === 'string' ? body.error : 'API error');

    this.status = status;

    if (typeof body.error !== 'string') {
      this.data = body.error.properties as ErrorData422;
    }
  }
}

export const myApi = async <T>(
  resource: string,
  options?: RequestInit & { params?: Record<string, string> },
): Promise<{ data: T }> => {
  const url = new URL(`${import.meta.env.VITE_API_URL}${resource}`);

  const params = options?.params;

  // ambil params
  if (params) {
    for (const key in params) {
      if (params[key]) url.searchParams.append(key, params[key]);
    }

    delete options.params;
  }

  const response = await fetch(url, {
    credentials: 'include',
    ...options,
  });

  const body = await response.json();

  if (!response.ok) {
    throw new APIError(response.status, body);
  }

  return body;
};

export const generateParams = (
  params: Record<string, string | number | null | undefined>,
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(params)
      .filter(([, value]) => value !== undefined && value !== null && value !== '')
      .map(([key, value]) => [key, String(value)]),
  );
