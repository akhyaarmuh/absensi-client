export type ErrorData422 = Record<string, { errors: string[] }>;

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

export const myApi = async <T>(resource: string, options?: RequestInit): Promise<{ data: T }> => {
  let token = localStorage.getItem('token');
  if (token) token = token.replaceAll('"', '');

  const response = await fetch(`${import.meta.env.VITE_API_URL}${resource}`, {
    ...options,
    headers: { ...options?.headers, Authorization: token || '' },
  });

  const body = await response.json();

  if (!response.ok) {
    throw new APIError(response.status, body);
  }

  return body;
};
