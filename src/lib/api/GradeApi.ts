import { myApi } from '.';
const resource = '/grades';

export type CreateRequest = { name: string };
export type CreateResponse = { id: string; name: string };
export const create = (data: CreateRequest) => {
  return myApi<CreateResponse>(`${resource}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export type SearchItemResponse = {
  id: string;
  name: string;
};
export const search = async () => {
  return myApi<SearchItemResponse[]>(resource, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });
};

export type GetResponse = {
  id: string;
  name: string;
};
export const get = (gradeId: string) => {
  return myApi<GetResponse>(`${resource}/${gradeId}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });
};

export type UpdateRequest = { name: string };
export const update = (gradeId: string, data: UpdateRequest) => {
  return myApi<{ date: true }>(`${resource}/${gradeId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export const remove = (gradeId: string) => {
  return myApi<{ data: true }>(`${resource}/${gradeId}`, {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
    },
  });
};
